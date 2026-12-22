import { describe, expect, it, vi } from 'vitest';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';
import { agentBody, createHarness } from '../testing/harness.js';

describe('chat work under resource pressure', () => {
  it('keeps twenty open chats to two active turns and drains the rest', async () => {
    const gate = new ThermalExecutionGate(2, null, undefined, () => 3 * 1024 * 1024 * 1024);
    const h = createHarness({ executionGate: gate });
    const chats = await Promise.all(Array.from({ length: 20 }, () => h.sessions.create(agentBody())));
    await Promise.all(chats.map((chat) => h.sessions.send(chat.id, 'work')));
    await vi.waitFor(() => expect(h.agent.runs).toHaveLength(2));
    expect(gate.snapshot()).toMatchObject({ activeChats: 2, queuedChats: 18, maxConcurrentChats: 2 });
    let peak = 2;
    for (let index = 0; index < chats.length; index += 1) {
      await vi.waitFor(() => expect(h.agent.runs[index]).toBeDefined());
      h.agent.runs[index]?.reply('done');
      peak = Math.max(peak, gate.snapshot().activeChats);
    }
    await vi.waitFor(() => expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0 }));
    expect(peak).toBe(2);
    gate.close();
  });
});
