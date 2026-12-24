import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../testing/harness.js';

describe('permission mode defaults', () => {
  it('uses full access for new chats unless a provider default was chosen', async () => {
    const h = createHarness();
    const first = await h.sessions.create(agentBody());
    expect((await h.sessions.snapshot(first.id)).config.mode).toBe('bypassPermissions');
    h.sessions.configure(first.id, { mode: 'auto' });
    expect(h.models.modeOf('claude')).toBe('auto');
    const next = await h.sessions.create(agentBody());
    expect((await h.sessions.snapshot(next.id)).config.mode).toBe('auto');
    await h.sessions.send(next.id, 'hi');
    expect(h.agent.last.spec.mode).toBe('auto');
    const codex = await h.sessions.create({ ...agentBody(), provider: 'codex' });
    expect((await h.sessions.snapshot(codex.id)).config.mode).toBe('bypassPermissions');
  });

  it('stays with each chat across a server restart, whatever the default became since', async () => {
    const first = createHarness();
    const { id } = await first.sessions.create(agentBody());
    first.sessions.configure(id, { mode: 'acceptEdits' });
    first.sessions.configure((await first.sessions.create(agentBody())).id, { mode: 'plan' });
    await new Promise((resolve) => setTimeout(resolve, 0));

    const second = createHarness({ stored: first.store.saved });
    await second.sessions.restore();
    second.models.setMode('claude', 'bypassPermissions');
    expect((await second.sessions.snapshot(id)).config.mode).toBe('acceptEdits');
    expect(second.sessions.get(id)?.meta['mode']).toBe('acceptEdits');
  });
  it.each([
    ['claude', 'max'],
    ['codex', 'xhigh'],
  ] as const)(
    'preserves %s reasoning effort after restart instead of silently changing the prefix',
    async (provider, effort) => {
      const h = createHarness();
      const { id } = await h.sessions.create({ ...agentBody(), provider });
      h.sessions.configure(id, { effort });
      const restored = createHarness({ stored: h.store.saved });
      await restored.sessions.restore();
      expect((await restored.sessions.settings(id)).effort).toBe(effort);
    },
  );

  it('starts chats at low reasoning effort and uses a chosen effort as the profile default', async () => {
    const h = createHarness();
    const codex = await h.sessions.create({ ...agentBody(), provider: 'codex' });
    expect((await h.sessions.settings(codex.id)).effort).toBe('low');
    await h.sessions.send(codex.id, 'hi');
    expect(h.agent.last.spec.effort).toBe('low');

    const claude = await h.sessions.create(agentBody());
    expect((await h.sessions.settings(claude.id)).effort).toBe('low');
    h.sessions.configure(claude.id, { effort: 'medium' });
    const next = await h.sessions.create(agentBody());
    expect((await h.sessions.settings(next.id)).effort).toBe('medium');
  });
});
