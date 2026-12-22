import { describe, expect, it } from 'vitest';
import type { AgentRun } from '../domain/agent.js';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';
import { TurnRunner, type RunnerDeps } from './TurnRunner.js';

const GIB = 1024 ** 3;
const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));
const run = { send: () => undefined, close: () => undefined, interrupt: () => undefined } as unknown as AgentRun;

function runnerOn(gate: ThermalExecutionGate, chatId: string): TurnRunner {
  let busy = false;
  const deps = {
    agent: { start: () => run },
    book: { add: () => undefined },
    settings: { run: () => ({}), started: () => undefined },
    notice: { began: () => undefined, stop: () => undefined },
    spec: () => ({}),
    sink: () => ({ event: () => undefined }),
    isBusy: () => busy,
    setBusy: (value: boolean) => { busy = value; },
    executionGate: gate,
    chatId,
  } as unknown as RunnerDeps;
  return new TurnRunner(deps);
}

describe('TurnRunner and the gate queue', () => {
  it('a turn that is delivered (finished) leaves no stale entry in the queue', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 32 * GIB);
    const holder = await gate.acquire(undefined, 'other');
    const runner = runnerOn(gate, 'chat-a');
    runner.enqueue('m1', 'hello', []);
    await flush();
    expect(gate.snapshot().queuedChats).toBe(1);
    runner.finished();
    await flush();
    expect(gate.snapshot().queuedChats).toBe(0);
    holder();
  });
  it('interrupt and close also clear the waiting entry', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 32 * GIB);
    const holder = await gate.acquire(undefined, 'other');
    for (const end of ['interrupt', 'close'] as const) {
      const runner = runnerOn(gate, 'chat-b');
      runner.enqueue('m1', 'hello', []);
      await flush();
      expect(gate.snapshot().queuedChats).toBe(1);
      runner[end]();
      await flush();
      expect(gate.snapshot().queuedChats).toBe(0);
    }
    holder();
  });
  it('by command the turn itself takes no slot', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, () => 32 * GIB);
    await gate.setSettings({ schedulingGranularity: 'command' }, 'deck-ui');
    const holder = await gate.acquire(undefined, 'other');
    const runner = runnerOn(gate, 'chat-c');
    runner.enqueue('m1', 'hello', []);
    await flush();
    expect(gate.snapshot().queuedChats).toBe(0);
    holder();
  });
});
