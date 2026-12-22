import { describe, expect, it } from 'vitest';
import { ChatCommandGate } from './ChatCommandGate.js';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';

const GIB = 1024 ** 3;
const gateOf = async (granularity: 'request' | 'command', max = 1) => {
  const gate = new ThermalExecutionGate(max, null, undefined, () => 32 * GIB);
  await gate.setSettings({ schedulingGranularity: granularity }, 'deck-ui');
  return gate;
};

describe('ChatCommandGate', () => {
  it('by request it never waits', async () => {
    const gate = await gateOf('request');
    const a = new ChatCommandGate(gate, 'a', () => false);
    await a.enter('c1');
    expect(gate.snapshot().activeChats).toBe(0);
  });
  it('by command, chats take turns: a finished command hands the slot to the other chat', async () => {
    const gate = await gateOf('command');
    const a = new ChatCommandGate(gate, 'a', () => false);
    const b = new ChatCommandGate(gate, 'b', () => false);
    const log: string[] = [];
    await a.enter('a1'); log.push('a1');
    const b1 = b.enter('b1').then(() => log.push('b1'));
    const a2 = a.enter('a2').then(() => log.push('a2'));
    await Promise.resolve();
    expect(log).toEqual(['a1']);
    a.leave('a1');
    await b1;
    expect(log).toEqual(['a1', 'b1']);
    b.leave('b1');
    await a2;
    expect(log).toEqual(['a1', 'b1', 'a2']);
  });
  it('a request that already holds a slot does not take a second one', async () => {
    const gate = await gateOf('command');
    await new ChatCommandGate(gate, 'a', () => true).enter('x');
    expect(gate.snapshot().activeChats).toBe(0);
  });
  it('releaseAll frees every held command slot', async () => {
    const gate = await gateOf('command', 2);
    const a = new ChatCommandGate(gate, 'a', () => false);
    await a.enter('1');
    expect(gate.snapshot().activeChats).toBe(1);
    a.releaseAll();
    expect(gate.snapshot().activeChats).toBe(0);
  });
});
