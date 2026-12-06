import { describe, expect, it } from 'vitest';
import { MemoryQueueStore } from '../testing/MemoryQueueStore.js';
import { agentBody, createHarness } from '../testing/harness.js';

describe('messages waiting in the queue across a restart', () => {
  it('are saved as they change and come back, in order, after the deck restarts', async () => {
    const queues = new MemoryQueueStore();
    const first = createHarness({ queues });
    const { id } = await first.sessions.create(agentBody());
    await first.sessions.send(id, 'working');
    await first.sessions.sendOrQueue(id, 'one');
    await first.sessions.sendOrQueue(id, 'two');
    expect(queues.read(id).map((q) => q.text)).toEqual(['one', 'two']);

    const second = createHarness({ stored: first.store.saved, queues });
    await second.sessions.restore();
    expect(second.sessions.queued(id).map((q) => q.text)).toEqual(['one', 'two']);
    expect(second.agent.runs).toHaveLength(0);
  });

  it('are forgotten once sent or when the chat is removed', async () => {
    const queues = new MemoryQueueStore();
    const h = createHarness({ queues });
    const { id } = await h.sessions.create(agentBody());
    await h.sessions.send(id, 'working');
    await h.sessions.sendOrQueue(id, 'later');
    h.agent.last.reply('ok');
    await new Promise((r) => setTimeout(r, 5));
    expect(queues.read(id)).toEqual([]);
    await h.sessions.sendOrQueue(id, 'again');
    await h.sessions.remove(id);
    expect(queues.saved.has(id)).toBe(false);
  });
});
