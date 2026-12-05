import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../testing/harness.js';

const settle = () => new Promise((r) => setTimeout(r, 5));

describe('steering a provider that cannot steer natively', () => {
  it('stops the answer and sends the message next, ahead of what was queued', async () => {
    const h = createHarness();
    const { id } = await h.sessions.create(agentBody());
    await h.sessions.send(id, 'first');
    await h.sessions.sendOrQueue(id, 'later');
    await h.sessions.sendOrQueue(id, 'change course', [], true);
    expect(h.agent.last.interrupted).toBe(1);
    expect(h.sessions.queued(id).map((q) => q.text)).toEqual(['change course', 'later']);
    h.agent.last.reply('stopped');
    await settle();
    expect(h.agent.last.sent.map((s) => s.text)).toEqual(['first', 'change course']);
  });

  it('just sends when nothing is being answered', async () => {
    const h = createHarness();
    const { id } = await h.sessions.create(agentBody());
    await h.sessions.sendOrQueue(id, 'hello', [], true);
    expect(h.agent.last.interrupted).toBe(0);
    expect(h.agent.last.sent.map((s) => s.text)).toEqual(['hello']);
  });
});
