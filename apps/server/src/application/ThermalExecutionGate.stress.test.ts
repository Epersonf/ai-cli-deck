import { afterEach, describe, expect, it, vi } from 'vitest';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';

const GIB = 1024 * 1024 * 1024;
afterEach(() => vi.useRealTimers());

/** Emulated agent turns: no provider, no tokens, only timers. */
const turn = async (gate: ThermalExecutionGate, chat: string, ms: number, log: string[]): Promise<void> => {
  const release = await gate.acquire(undefined, chat);
  log.push(`start:${chat}`);
  await new Promise((resolve) => setTimeout(resolve, ms));
  log.push(`end:${chat}`);
  release();
};

describe('overload stress (emulated, zero tokens)', () => {
  it('many slow chats never starve the deck and a multi-hour chat never blocks the others', async () => {
    vi.useFakeTimers();
    const gate = new ThermalExecutionGate(10, null, undefined, () => 32 * GIB);
    const log: string[] = [];
    const hours = turn(gate, 'marathon', 4 * 3600_000, log);
    const quick = Array.from({ length: 60 }, (_, index) => turn(gate, `chat-${index % 15}`, 30_000 + index * 100, log));
    let heartbeat = 0;
    const pulse = setInterval(() => { heartbeat += 1; gate.snapshot(); }, 60_000);
    await vi.advanceTimersByTimeAsync(3 * 60_000);
    expect(gate.snapshot().activeChats).toBeLessThanOrEqual(10);
    await vi.advanceTimersByTimeAsync(20 * 60_000);
    await Promise.all(quick);
    expect(log.filter((entry) => entry.startsWith('end:chat-'))).toHaveLength(60);
    expect(gate.snapshot()).toMatchObject({ activeChats: 1, queuedChats: 0 });
    await vi.advanceTimersByTimeAsync(4 * 3600_000);
    await hours;
    clearInterval(pulse);
    expect(heartbeat).toBeGreaterThan(250);
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0 });
  });

  it('heat, low memory and cpu saturation only slow work; the queue resumes and nothing is lost', async () => {
    vi.useFakeTimers();
    let free = 32 * GIB;
    const gate = new ThermalExecutionGate(10, null, undefined, () => free);
    const log: string[] = [];
    gate.observeTemperature(46);
    const jobs = Array.from({ length: 30 }, (_, index) => turn(gate, `c${index}`, 5_000, log));
    await vi.advanceTimersByTimeAsync(60_000);
    expect(log).toHaveLength(0);
    expect(gate.snapshot()).toMatchObject({ paused: true, queuedChats: 30, effectiveConcurrentChats: 0 });
    gate.observeTemperature(30);
    free = 1 * GIB;
    await vi.advanceTimersByTimeAsync(60_000);
    expect(gate.snapshot().limitReason).toContain('memória livre');
    free = 32 * GIB;
    gate.observeTemperature(31);
    await vi.advanceTimersByTimeAsync(120_000);
    await Promise.all(jobs);
    expect(log.filter((entry) => entry.startsWith('end:'))).toHaveLength(30);
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0, paused: false });
  });

  it('a sensor stuck hot with nothing running still admits one turn after the starvation window', async () => {
    vi.useFakeTimers();
    const gate = new ThermalExecutionGate(10, null, undefined, () => 32 * GIB);
    const log: string[] = [];
    gate.observeTemperature(60);
    const job = turn(gate, 'stuck', 1_000, log);
    await vi.advanceTimersByTimeAsync(299_000);
    expect(log).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(2_000);
    gate.observeTemperature(60);
    await vi.advanceTimersByTimeAsync(2_000);
    await job;
    expect(log).toEqual(['start:stuck', 'end:stuck']);
  });

  it('battery saving or a lower limit applied while busy never drops running or queued turns', async () => {
    vi.useFakeTimers();
    const gate = new ThermalExecutionGate(10, null, undefined, () => 32 * GIB);
    const log: string[] = [];
    const jobs = Array.from({ length: 25 }, (_, index) => turn(gate, `b${index}`, 10_000, log));
    await vi.advanceTimersByTimeAsync(1_000);
    await gate.setSettings({ maxConcurrentChats: 1 }, 'deck-ui');
    await gate.setSettings({ cpuPausePercent: 50, temperatureLimitC: 35 }, 'external-ai-client');
    await vi.advanceTimersByTimeAsync(10 * 60_000);
    await gate.setSettings({ maxConcurrentChats: 10, temperatureLimitC: 45 }, 'deck-ui');
    await vi.advanceTimersByTimeAsync(10 * 60_000);
    await Promise.all(jobs);
    expect(log.filter((entry) => entry.startsWith('end:'))).toHaveLength(25);
  });

  it('aborted waits are cleaned up and cannot leak slots', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 4 * GIB);
    const first = await gate.acquire(undefined, 'a');
    const controllers = Array.from({ length: 200 }, () => new AbortController());
    const waits = controllers.map((controller, index) => gate.acquire(controller.signal, `w${index}`).then(() => 'ran', () => 'aborted'));
    controllers.forEach((controller) => controller.abort());
    expect(await Promise.all(waits)).toEqual(Array(200).fill('aborted'));
    expect(gate.snapshot().queuedChats).toBe(0);
    first();
    (await gate.acquire(undefined, 'after'))();
    expect(gate.snapshot().activeChats).toBe(0);
  });
});
