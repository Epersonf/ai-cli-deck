import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';
import { hostTemperatureC } from './HostTemperature.js';

describe('chat resource gate', () => {
  it('limit 10 with several producing chats never exceeds ten active turns', async () => {
    const gate = new ThermalExecutionGate(10, null, undefined, () => 32 * 1024 * 1024 * 1024);
    let active = 0;
    let peak = 0;
    const turns = Array.from({ length: 36 }, async (_, index) => {
      const release = await gate.acquire(undefined, `chat-${index % 12}`);
      active += 1;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, 2));
      active -= 1;
      release();
    });
    await Promise.all(turns);
    expect(peak).toBe(10);
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0, settings: { maxConcurrentChats: 10 } });
  });

  it('keeps the configured limit and explains any automatic reduction', () => {
    const gate = new ThermalExecutionGate(10, null, undefined, () => (900 + 2 * 600) * 1024 * 1024);
    const state = gate.snapshot();
    expect(state.maxConcurrentChats).toBe(10);
    expect(state.effectiveConcurrentChats).toBe(2);
    expect(state.limitReason).toContain('Running 2 of the configured 10');
    const roomy = new ThermalExecutionGate(10, null, undefined, () => 32 * 1024 * 1024 * 1024).snapshot();
    expect(roomy).toMatchObject({ maxConcurrentChats: 10, effectiveConcurrentChats: 10, limitReason: null });
  });

  it('fifo scheduler serves strictly in arrival order and presets are selectable', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 4 * 1024 * 1024 * 1024);
    expect(gate.settings().schedulingAlgorithm).toBe('round-robin');
    await gate.setSettings({ schedulingAlgorithm: 'fifo' }, 'deck-ui');
    const first = await gate.acquire(undefined, 'a');
    const order: string[] = [];
    const turns = ['a', 'a', 'b'].map((chat) => gate.acquire(undefined, chat).then((release) => { order.push(chat); release(); }));
    first();
    await Promise.all(turns);
    expect(order).toEqual(['a', 'a', 'b']);
    await expect(gate.setSettings({ schedulingAlgorithm: 'nope' as never }, 'deck-ui')).rejects.toThrow();
  });

  it('limit 1 enqueues work with a visible wait reason', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 4 * 1024 * 1024 * 1024);
    const active = await gate.acquire(undefined, 'chat-a');
    const waiting = gate.acquire(undefined, 'chat-b');
    expect(gate.snapshot()).toMatchObject({ activeChats: 1, queuedChats: 1, queueReason: 'Waiting for a concurrency slot (limit 1).' });
    active();
    const release = await waiting;
    release();
  });

  it('defaults to ten concurrent chats, supports the safe ceiling, and shows a bounded queue', async () => {
    const gate = new ThermalExecutionGate(undefined, null, undefined, () => 32 * 1024 * 1024 * 1024);
    expect(gate.settings().maxConcurrentChats).toBe(10);
    await gate.setSettings({ maxConcurrentChats: 32 }, 'deck-ui');
    const releases: Array<() => void> = [];
    const tasks = Array.from({ length: 240 }, () => gate.acquire().then((release) => releases.push(release)));
    await vi.waitFor(() => expect(gate.snapshot()).toMatchObject({ activeChats: 32, queuedChats: 208, queueTruncated: true }));
    expect(gate.snapshot().queue).toHaveLength(200);
    while (gate.snapshot().queuedChats > 0) {
      releases.splice(0).forEach((release) => release());
      await vi.waitFor(() => expect(releases.length).toBeGreaterThan(0));
    }
    releases.splice(0).forEach((release) => release());
    await Promise.all(tasks);
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0 });
  });

  it('round-robin has no starvation across queued chat lanes', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 4 * 1024 * 1024 * 1024);
    const first = await gate.acquire(undefined, 'chat-a');
    const starts: string[] = [];
    const next = (chatId: string) => gate.acquire(undefined, chatId).then((release) => { starts.push(chatId); return release; });
    const sameChat = next('chat-a');
    const chatB = next('chat-b');
    const chatC = next('chat-c');
    expect(gate.snapshot().queue.map((item) => item.chatId)).toEqual(['chat-a', 'chat-b', 'chat-c']);
    first();
    const releaseB = await chatB;
    expect(starts).toEqual(['chat-b']);
    releaseB();
    const releaseC = await chatC;
    expect(starts).toEqual(['chat-b', 'chat-c']);
    releaseC();
    const releaseA = await sameChat;
    expect(starts).toEqual(['chat-b', 'chat-c', 'chat-a']);
    releaseA();
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0 });
  });

  it('changes the concurrency limit at runtime without restarting or losing queued turns', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 4 * 1024 * 1024 * 1024);
    const active = await gate.acquire(undefined, 'chat-a');
    let started = false;
    const waiting = gate.acquire(undefined, 'chat-b').then((release) => { started = true; release(); });
    expect(gate.snapshot().queuedChats).toBe(1);
    await gate.setSettings({ maxConcurrentChats: 2 }, 'deck-ui');
    await vi.waitFor(() => expect(started).toBe(true));
    active();
    await waiting;
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0, settings: { maxConcurrentChats: 2 } });
  });

  it('configurable concurrency lock can be removed without restarting the active worker', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 32 * 1024 * 1024 * 1024);
    const active = await gate.acquire(undefined, 'chat-a');
    let secondStarted = false;
    const waiting = gate.acquire(undefined, 'chat-b').then((release) => { secondStarted = true; release(); });
    expect(gate.snapshot().queuedChats).toBe(1);
    await gate.setSettings({ maxConcurrentChats: 10 }, 'deck-ui');
    await vi.waitFor(() => expect(secondStarted).toBe(true));
    expect(gate.snapshot().settings.maxConcurrentChats).toBe(10);
    active();
    await waiting;
  });

  it('caps simultaneous work and drains queued chats as slots free', async () => {
    const gate = new ThermalExecutionGate(2, null, undefined, () => 3 * 1024 * 1024 * 1024);
    let active = 0;
    let peak = 0;
    const work = Array.from({ length: 20 }, async () => {
      const release = await gate.acquire();
      active += 1;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, 2));
      active -= 1;
      release();
    });
    await Promise.all(work);
    expect(peak).toBe(2);
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0, maxConcurrentChats: 2 });
  });

  it('thermal pause can be removed after cooling and queued work resumes', async () => {
    const gate = new ThermalExecutionGate(2, null, undefined, () => 3 * 1024 * 1024 * 1024);
    await gate.setThreshold(40);
    gate.observeTemperature(41);
    expect(gate.snapshot()).toMatchObject({ paused: true, temperatureC: 41, thresholdC: 40 });
    let started = false;
    const waiting = gate.acquire().then((release) => { started = true; release(); });
    await new Promise((resolve) => setTimeout(resolve, 5));
    expect(started).toBe(false);
    gate.observeTemperature(38);
    await waiting;
    expect(started).toBe(true);
  });

  it('persists a bounded temperature threshold and cancels a queued chat', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'deck-thermal-'));
    const path = join(dir, 'thermal.json');
    const gate = new ThermalExecutionGate(1, null, path, () => 3 * 1024 * 1024 * 1024);
    await gate.setThreshold(39.5);
    expect(JSON.parse(await readFile(path, 'utf8')).settings).toMatchObject({ temperatureLimitC: 39.5 });
    gate.observeTemperature(41);
    const abort = new AbortController();
    const waiting = gate.acquire(abort.signal);
    abort.abort();
    await expect(waiting).rejects.toThrow('cancelled');
    await expect(gate.setThreshold(60)).rejects.toThrow('between 35 and 50');
    await rm(dir, { recursive: true, force: true });
  });

  it('persists bounded global settings and attributes the change without storing credentials', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'deck-overload-'));
    const gate = new ThermalExecutionGate(4, null, join(dir, 'overload.json'), () => 3_000_000_000);
    await gate.setSettings({ maxConcurrentChats: 3, temperatureLimitC: 41, memoryReserveMiB: 1200, memoryPerChatMiB: 700, cpuPausePercent: 90 }, 'external-ai-client');
    expect(gate.snapshot().settings).toMatchObject({ maxConcurrentChats: 3, temperatureLimitC: 41, memoryReserveMiB: 1200, memoryPerChatMiB: 700, cpuPausePercent: 90 });
    await expect(gate.setSettings({ maxConcurrentChats: 99 }, 'deck-ui')).rejects.toThrow('between 1 and 32');
    const restored = new ThermalExecutionGate(4, null, join(dir, 'overload.json'), () => 3_000_000_000);
    await restored.restore();
    expect(restored.snapshot().settings.maxConcurrentChats).toBe(3);
    expect(restored.audit()).toMatchObject([{ actor: 'external-ai-client', scope: 'global', changed: { maxConcurrentChats: { after: 3, before: 4 } } }]);
    expect(JSON.stringify(restored.audit())).not.toContain('x-deck-token');
    await rm(dir, { recursive: true, force: true });
  });

  it('enforces per-chat settings under global ceilings and applies the chat temperature limit', async () => {
    const gate = new ThermalExecutionGate(3, null, undefined, () => 3_000_000_000);
    await gate.setSettings({ temperatureLimitC: 45, maxConcurrentChats: 3 }, 'deck-ui');
    await expect(gate.setChatSettings('chat-a', { temperatureLimitC: 46 }, 'external-ai-client')).rejects.toThrow('cannot exceed the global limit');
    await gate.setChatSettings('chat-a', { temperatureLimitC: 38, maxConcurrentTurns: 1, memoryBudgetMiB: 400 }, 'external-ai-client');
    gate.observeTemperature(39);
    let chatStarted = false;
    let otherStarted = false;
    const chatWait = gate.acquire(undefined, 'chat-a').then((release) => { chatStarted = true; release(); });
    const otherWait = gate.acquire(undefined, 'chat-b').then((release) => { otherStarted = true; release(); });
    await new Promise((resolve) => setTimeout(resolve, 2));
    expect(chatStarted).toBe(false);
    expect(otherStarted).toBe(true);
    gate.observeTemperature(37);
    await chatWait;
    await otherWait;
    expect(gate.audit().at(-1)).toMatchObject({ actor: 'external-ai-client', scope: 'chat', target: 'chat-a' });
    await gate.setChatSettings('chat-c', { temperatureLimitC: 44 }, 'external-ai-client');
    await gate.setSettings({ temperatureLimitC: 40 }, 'deck-ui');
    expect(gate.chatSettings('chat-c').temperatureLimitC).toBe(40);
    expect(gate.audit().at(-1)).toMatchObject({ actor: 'deck-ui', scope: 'global', target: 'global' });
  });

  it('reads Android battery temperature and exposes a visible pause state', async () => {
    const gate = new ThermalExecutionGate(2, { request: async () => ({ temperatureC: 44.2 }) } as never, undefined, () => 3 * 1024 * 1024 * 1024);
    await gate.setThreshold(42);
    gate.start();
    await vi.waitFor(() => expect(gate.snapshot()).toMatchObject({ temperatureC: 44.2, paused: true }));
    gate.close();
  });

  it('reads the hottest standard host sensor when no Android bridge is connected', async () => {
    const io = {
      readdir: async (path: string) => path === '/sys/class/thermal'
        ? ['thermal_zone0', 'thermal_zone1']
        : path === '/sys/class/hwmon' ? ['hwmon0'] : ['temp1_input'],
      readFile: async (path: string) => path.endsWith('thermal_zone0/temp') ? '41000' : path.endsWith('thermal_zone1/temp') ? '46500' : '44000',
    };
    await expect(hostTemperatureC(io)).resolves.toBe(46.5);
    const gate = new ThermalExecutionGate(1, null, undefined, () => 3_000_000_000, () => hostTemperatureC(io));
    await gate.setThreshold(45);
    await gate.refresh();
    expect(gate.snapshot()).toMatchObject({ temperatureC: 46.5, paused: true, effectiveConcurrentChats: 0 });
  });

  it('reports host CPU and memory pressure for non-phone deployments', async () => {
    const gate = new ThermalExecutionGate(3, null, undefined, () => 2_000_000_000);
    expect(gate.snapshot()).toMatchObject({
      totalMemoryBytes: expect.any(Number),
      memoryUsedPercent: expect.any(Number),
      cpuPercent: null,
      temperatureC: null,
      effectiveConcurrentChats: 1,
    });
  });

  it('queues turns when the soft per-chat memory budget is exceeded and resumes after memory recovers', async () => {
    let free = 1_000_000_000;
    const gate = new ThermalExecutionGate(2, null, undefined, () => free);
    gate.start();
    await gate.refresh();
    expect(gate.snapshot()).toMatchObject({ paused: true, effectiveConcurrentChats: 0 });
    let started = false;
    const waiting = gate.acquire().then((release) => { started = true; release(); });
    free = 3_000_000_000;
    await gate.refresh();
    await waiting;
    expect(started).toBe(true);
    gate.close();
  });

  it('gathers phone and host readings in parallel', async () => {
    const slow = (value: number) => new Promise<number>((resolve) => setTimeout(() => resolve(value), 80));
    const phone = { request: async () => ({ temperatureC: await slow(33) }) } as never;
    const gate = new ThermalExecutionGate(2, phone, undefined, () => 4 * 1024 * 1024 * 1024, () => slow(36));
    const started = Date.now();
    await gate.refresh();
    expect(Date.now() - started).toBeLessThan(140);
    expect(gate.snapshot().temperatureC).toBe(33);
  });
});
