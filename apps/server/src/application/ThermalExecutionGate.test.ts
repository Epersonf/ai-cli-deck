import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';

describe('chat resource gate', () => {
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

  it('queues new work at the configured temperature limit and resumes after cooling', async () => {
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
    expect(JSON.parse(await readFile(path, 'utf8'))).toEqual({ thresholdC: 39.5 });
    gate.observeTemperature(41);
    const abort = new AbortController();
    const waiting = gate.acquire(abort.signal);
    abort.abort();
    await expect(waiting).rejects.toThrow('cancelled');
    await expect(gate.setThreshold(60)).rejects.toThrow('between 35 and 50');
    await rm(dir, { recursive: true, force: true });
  });

  it('reads Android battery temperature and exposes a visible pause state', async () => {
    const gate = new ThermalExecutionGate(2, { request: async () => ({ temperatureC: 44.2 }) } as never, undefined, () => 3 * 1024 * 1024 * 1024);
    await gate.setThreshold(42);
    gate.start();
    await vi.waitFor(() => expect(gate.snapshot()).toMatchObject({ temperatureC: 44.2, paused: true }));
    gate.close();
  });

  it('queues turns when the soft per-chat memory budget is exceeded and resumes after memory recovers', async () => {
    let free = 1_000_000_000;
    const gate = new ThermalExecutionGate(2, null, undefined, () => free);
    gate.start();
    await gate.refresh();
    expect(gate.snapshot()).toMatchObject({ paused: true, maxConcurrentChats: 0 });
    let started = false;
    const waiting = gate.acquire().then((release) => { started = true; release(); });
    free = 3_000_000_000;
    await gate.refresh();
    await waiting;
    expect(started).toBe(true);
    gate.close();
  });
});
