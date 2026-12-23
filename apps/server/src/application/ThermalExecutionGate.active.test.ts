import { describe, expect, it } from 'vitest';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';
import { ChatCommandGate } from './ChatCommandGate.js';

const MEMORY = () => 32 * 1024 * 1024 * 1024;
const tick = () => new Promise((resolve) => setTimeout(resolve, 5));

describe('active turn count', () => {
  it('returns to zero when a turn ends, fails or is interrupted while waiting', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, MEMORY);
    const running = await gate.acquire(undefined, 'a');
    const waiting = new AbortController();
    const interrupted = gate.acquire(waiting.signal, 'b');
    waiting.abort();
    await expect(interrupted).rejects.toThrow('cancelled');
    running();
    running();
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0 });
  });

  it('frees the queue when a command slot is still held after the turn ended', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, MEMORY);
    await gate.setSettings({ schedulingGranularity: 'command' }, 'deck-ui');
    const commands = new ChatCommandGate(gate, 'a', () => false);
    await commands.enter('tool-1');
    expect(gate.snapshot().activeChats).toBe(1);
    commands.releaseAll();
    expect(gate.snapshot().activeChats).toBe(0);
  });

  it('does not keep a slot that was granted after the turn already released its commands', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, MEMORY);
    await gate.setSettings({ schedulingGranularity: 'command' }, 'deck-ui');
    const blocker = await gate.acquire(undefined, 'other');
    const commands = new ChatCommandGate(gate, 'a', () => false);
    const entering = commands.enter('tool-1');
    commands.releaseAll();
    blocker();
    await entering;
    await tick();
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0 });
  });
});
