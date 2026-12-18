import { describe, expect, it } from 'vitest';
import { setupAgents } from '../../testing/agentKit.js';
import { createAgentTools } from './agentTools.js';

describe('agent chat tools', () => {
  it('creates a visible child chat and starts it with attributed instructions', async () => {
    const { tools, h, a } = await setupAgents();
    const created = await tools.createChat('Inspect the build', 'Build review');
    const session = h.sessions.get(created.id);
    expect(session).toMatchObject({ name: 'Build review', provider: a.provider, parentId: a.id });
    const events = await h.sessions.snapshotEvents(created.id);
    expect(events[0]).toMatchObject({
      t: 'user', text: 'Inspect the build', origin: { sessionId: a.id, name: a.provider },
    });
  });

  it('sends to another same-profile chat and records the exact source', async () => {
    const { tools, h, a, b } = await setupAgents();
    await tools.sendToChat(b.id, 'Run the focused tests');
    const [message] = await h.sessions.snapshotEvents(b.id);
    expect(message).toMatchObject({
      t: 'user', text: 'Run the focused tests',
      origin: { sessionId: a.id, name: a.provider, calledAt: expect.any(String) },
    });
  });

  it('lists same-profile chats and reads a bounded page with a stable cursor', async () => {
    const { tools, h, b } = await setupAgents();
    expect(tools.listChats().chats.map((chat) => chat.id)).toContain(b.id);
    h.sessions.seed(b.id, [
      { t: 'user', id: 'u1', text: 'first', attachments: [], at: 'a' },
      { t: 'text', id: 'a1', text: 'answer one', at: 'b' },
      { t: 'user', id: 'u2', text: 'second', attachments: [], at: 'c' },
      { t: 'text', id: 'a2', text: 'answer two', at: 'd' },
    ]);
    const latest = await tools.readChat(b.id, undefined, 2);
    expect(latest.messages.map((message) => message.text)).toEqual(['second', 'answer two']);
    const previous = await tools.readChat(b.id, latest.before, 2);
    expect(previous.messages.map((message) => message.text)).toEqual(['first', 'answer one']);
    expect(previous.hasEarlier).toBe(false);
  });

  it('rejects self-messaging and cross-profile reads', async () => {
    const { tools, h, a } = await setupAgents();
    const other = await h.sessions.create({ ...{ provider: 'codex', cwd: '/work', useWorktree: false, chatId: null } });
    await expect(tools.sendToChat(a.id, 'loop')).rejects.toThrow('cannot message itself');
    await expect(tools.readChat(other.id)).rejects.toThrow('not found');
  });

  it('caps nesting and protects its internal limit metadata', async () => {
    const { tools, deps } = await setupAgents();
    const child = await tools.createChat('first level');
    const second = await createAgentTools(deps, child.id).createChat('second level');
    await expect(createAgentTools(deps, second.id).createChat('third level'))
      .rejects.toThrow('2 levels deep');
    await expect(tools.meta('agentChatDepth', '0')).rejects.toThrow('reserved');
  });
});
