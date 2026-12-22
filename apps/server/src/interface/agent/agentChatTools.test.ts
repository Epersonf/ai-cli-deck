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
      t: 'user',
      text: 'Inspect the build',
      origin: { sessionId: a.id, name: a.provider },
    });
  });

  it('sends to another same-profile chat and records the exact source', async () => {
    const { tools, h, a, b } = await setupAgents();
    await tools.sendToChat(b.id, 'Run the focused tests');
    const [message] = await h.sessions.snapshotEvents(b.id);
    expect(message).toMatchObject({
      t: 'user',
      text: 'Run the focused tests',
      origin: { sessionId: a.id, name: a.provider, calledAt: expect.any(String) },
    });
  });

  it('configures another chat and reports its config', async () => {
    const { tools, b } = await setupAgents();
    const config = tools.configureChat(b.id, { effort: 'low', autoCompact: 'off' });
    expect(config).toMatchObject({ effort: 'low', autoCompact: 'off' });
    expect(tools.getChatConfig(b.id)).toMatchObject({ effort: 'low' });
    expect(() => tools.configureChat(b.id, {})).toThrow();
    await tools.sendToChat(b.id, 'go', { effort: 'high' });
    expect(tools.getChatConfig(b.id)).toMatchObject({ effort: 'high' });
  });

  it('stops another chat through its live provider run', async () => {
    const { tools, h, b } = await setupAgents();
    await h.sessions.send(b.id, 'keep running until interrupted');
    const activeRun = h.agent.last;
    expect(activeRun.interrupted).toBe(0);
    expect(tools.stopChat(b.id)).toEqual({ id: b.id, stopped: true });
    expect(activeRun.interrupted).toBe(1);
  });

  it('finds archived chats by title only when asked to include them', async () => {
    const { tools, h, b } = await setupAgents();
    await h.sessions.rename(b.id, 'Quarterly Réview');
    await tools.archiveChat(b.id, true);
    expect(tools.searchChats('quarterly review').chats.map((chat) => chat.id)).not.toContain(b.id);
    expect(tools.searchChats('quarterly review', 30, undefined, true).chats.map((chat) => chat.id)).toContain(b.id);
  });

  it('forces a real provider run when a message reaches an idle chat', async () => {
    const { tools, h, b } = await setupAgents();
    expect(h.sessions.get(b.id)?.status).not.toBe('running');
    await tools.sendToChat(b.id, 'wake up and work');
    expect(h.agent.runs).toHaveLength(1);
    expect(JSON.stringify(h.agent.last.sent)).toContain('wake up and work');
  });

  it('archives and restores a target chat, and deletes it on request', async () => {
    const { tools, h, b } = await setupAgents();
    const archived = await tools.archiveChat(b.id, true);
    expect(archived.archived).toBe(true);
    expect(h.sessions.get(b.id)?.archivedAt).not.toBeNull();
    expect(tools.listChats().chats.map((chat) => chat.id)).not.toContain(b.id);
    expect((await tools.archiveChat(b.id, false)).archived).toBe(false);
    expect(h.sessions.get(b.id)?.archivedAt).toBeNull();
    expect(await tools.deleteChat(b.id)).toEqual({ id: b.id, deleted: true });
    expect(h.sessions.get(b.id)).toBeUndefined();
  });

  it('does not let a chat archive or delete itself', async () => {
    const { tools, a } = await setupAgents();
    await expect(tools.archiveChat(a.id, true)).rejects.toThrow('cannot manage itself');
    await expect(tools.deleteChat(a.id)).rejects.toThrow('cannot manage itself');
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

  it('rejects self-messaging and reads chats across available profiles', async () => {
    const { tools, h, a } = await setupAgents();
    const other = await h.sessions.create({
      ...{ provider: 'codex', cwd: '/work', useWorktree: false, chatId: null },
    });
    await expect(tools.sendToChat(a.id, 'loop')).rejects.toThrow('cannot message itself');
    await expect(tools.readChat(other.id)).resolves.toMatchObject({ profile: 'Codex' });
  });


  it('searches chat titles and folders across available profiles', async () => {
    const { tools, h, b } = await setupAgents();
    await h.sessions.rename(b.id, 'Project beta');
    const found = tools.searchChats('project beta');
    expect(found.chats.map((chat) => chat.id)).toContain(b.id);
    expect(tools.searchChats('missing').chats).toEqual([]);
  });

  it('records AI client as the author when its remote MCP context sends a message', async () => {
    const { h, a, b, deps } = await setupAgents();
    await createAgentTools(deps, a.id, 'AI client').sendToChat(b.id, 'Review this');
    const [message] = await h.sessions.snapshotEvents(b.id);
    expect(message).toMatchObject({ origin: { sessionId: a.id, name: 'AI client' } });
  });

  it('caps nesting and protects its internal limit metadata', async () => {
    const { tools, deps } = await setupAgents();
    const child = await tools.createChat('first level');
    const second = await createAgentTools(deps, child.id).createChat('second level');
    await expect(createAgentTools(deps, second.id).createChat('third level')).rejects.toThrow(
      '2 levels deep',
    );
    await expect(tools.meta('agentChatDepth', '0')).rejects.toThrow('reserved');
  });
});
