import { describe, expect, it } from 'vitest';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';
import { TurnSlot } from './TurnSlot.js';

const MEMORY = () => 32 * 1024 * 1024 * 1024;

describe('turn slot', () => {
  it('gives back a slot it still held when a new one is taken', async () => {
    const gate = new ThermalExecutionGate(2, null, undefined, MEMORY);
    const slot = new TurnSlot(gate, undefined);
    slot.hold(await gate.acquire());
    slot.hold(await gate.acquire());
    expect(gate.snapshot().activeChats).toBe(1);
    slot.drop();
    expect(gate.snapshot().activeChats).toBe(0);
  });

  it('releases the commands of a turn that finished, so the next turn can start', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, MEMORY);
    await gate.setSettings({ schedulingGranularity: 'command' }, 'deck-ui');
    const slot = new TurnSlot(gate, 'a');
    const spec = slot.withCommands({} as never);
    await spec.commandGate?.enter('tool-1');
    expect(gate.snapshot().activeChats).toBe(1);
    slot.endTurn();
    expect(gate.snapshot().activeChats).toBe(0);
  });
});
