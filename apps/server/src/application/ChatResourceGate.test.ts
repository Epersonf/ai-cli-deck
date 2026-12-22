import { describe, expect, it, vi } from 'vitest';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';
import { agentBody, createHarness } from '../testing/harness.js';

describe('chat work under resource pressure', () => {
  it('stress simulates fifty open chats with ten concurrent provider-free runs and drains the rest', async () => {
    const gate = new ThermalExecutionGate(undefined, null, undefined, () => 16 * 1024 * 1024 * 1024);
    const h = createHarness({ executionGate: gate });
    const chats = await Promise.all(Array.from({ length: 50 }, () => h.sessions.create(agentBody())));
    await Promise.all(chats.map((chat) => h.sessions.send(chat.id, 'work')));
    await vi.waitFor(() => expect(h.agent.runs).toHaveLength(10));
    expect(gate.snapshot()).toMatchObject({ activeChats: 10, queuedChats: 40, maxConcurrentChats: 10 });
    let peak = 10;
    for (let index = 0; index < chats.length; index += 1) {
      await vi.waitFor(() => expect(h.agent.runs[index]).toBeDefined());
      h.agent.runs[index]?.reply('done');
      peak = Math.max(peak, gate.snapshot().activeChats);
    }
    await vi.waitFor(() => expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0 }));
    expect(peak).toBe(10);
    gate.close();
  });
});
