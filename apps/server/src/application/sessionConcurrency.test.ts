import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../testing/harness.js';
import type { FakeRun } from '../testing/fakeAgent.js';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';

const GIB = 1024 * 1024 * 1024;
const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 20));

async function setup(limit: number, chats: number) {
  const gate = new ThermalExecutionGate(limit, null, undefined, () => 32 * GIB);
  const h = createHarness({ executionGate: gate });
  const ids: string[] = [];
  for (let i = 0; i < chats; i += 1) ids.push((await h.sessions.create({ ...agentBody() })).id);
  return { gate, h, ids };
}

/** Real SessionManager + TurnRunner + gate; only the provider is emulated (no tokens). */
describe('session concurrency through the real turn path', () => {
  it('with the default limit of 10, ten chats produce at once and nothing is held back', async () => {
    const { gate, h, ids } = await setup(10, 10);
    for (const id of ids) await h.sessions.send(id, 'work');
    await flush();
    const snap = gate.snapshot();
    expect(snap.maxConcurrentChats).toBe(10);
    expect(snap.effectiveConcurrentChats).toBe(10);
    expect(snap.activeChats).toBe(10);
    expect(snap.queuedChats).toBe(0);
    expect(snap.limitReason).toBeNull();
    expect(h.agent.runs).toHaveLength(10);
  });

  it('limit 1 queues the second chat with a visible reason, then round-robins as turns end', async () => {
    const { gate, h, ids } = await setup(1, 3);
    await h.sessions.send(ids[0] as string, 'a');
    await h.sessions.send(ids[1] as string, 'b');
    await h.sessions.send(ids[2] as string, 'c');
    await flush();
    expect(h.agent.runs).toHaveLength(1);
    expect(gate.snapshot()).toMatchObject({ activeChats: 1, queuedChats: 2 });
    expect(gate.snapshot().queueReason).toMatch(/\S/);
    (h.agent.runs[0] as FakeRun).reply('done a');
    await flush();
    expect(h.agent.runs).toHaveLength(2);
    (h.agent.runs[1] as FakeRun).reply('done b');
    await flush();
    expect(h.agent.runs).toHaveLength(3);
    (h.agent.runs[2] as FakeRun).reply('done c');
    await flush();
    expect(gate.snapshot()).toMatchObject({ activeChats: 0, queuedChats: 0 });
  });

  it('raising the limit releases queued chats without restarting the running one', async () => {
    const { gate, h, ids } = await setup(1, 3);
    for (const id of ids) await h.sessions.send(id, 'go');
    await flush();
    const first = h.agent.runs[0] as FakeRun;
    expect(h.agent.runs).toHaveLength(1);
    await gate.setSettings({ maxConcurrentChats: 3 }, 'deck-ui');
    await flush();
    expect(h.agent.runs).toHaveLength(3);
    expect(first.closed).toBe(false);
    expect(gate.snapshot().settings.maxConcurrentChats).toBe(3);
  });

  it('keeps the configured limit visible when memory shrinks the effective one, never silently', async () => {
    let free = 32 * GIB;
    const gate = new ThermalExecutionGate(10, null, undefined, () => free);
    free = 1 * GIB;
    const snap = gate.snapshot();
    expect(snap.maxConcurrentChats).toBe(10);
    expect(snap.effectiveConcurrentChats).toBeLessThan(10);
    expect(snap.limitReason).toMatch(/\S/);
  });
});
