import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../testing/harness.js';

async function trio() {
  const h = createHarness();
  const a = await h.sessions.create(agentBody());
  const b = await h.sessions.create(agentBody(), { treeParentId: a.id });
  const c = await h.sessions.create(agentBody(), { treeParentId: b.id });
  return { h, a, b, c };
}

describe('the chat tree', () => {
  it('starts a chat under the chat that made it', async () => {
    const { h, a, b } = await trio();
    expect(h.sessions.get(a.id)?.treeParentId).toBeNull();
    expect(h.sessions.get(b.id)?.treeParentId).toBe(a.id);
  });

  it('moves a chat under another and tells the clients', async () => {
    const { h, a, c } = await trio();
    h.events.length = 0;
    await h.sessions.setTreeParent(c.id, a.id);
    expect(h.sessions.get(c.id)?.treeParentId).toBe(a.id);
    expect(h.events.some((e) => e.kind === 'session' && e.session.id === c.id)).toBe(true);
  });

  it('refuses a loop: under itself or under its own descendant', async () => {
    const { h, a, c } = await trio();
    await expect(h.sessions.setTreeParent(a.id, a.id)).rejects.toThrow(/loop/i);
    await expect(h.sessions.setTreeParent(a.id, c.id)).rejects.toThrow(/loop/i);
    expect(h.sessions.get(a.id)?.treeParentId).toBeNull();
  });

  it('sets a chat free with null', async () => {
    const { h, b } = await trio();
    await h.sessions.setTreeParent(b.id, null);
    expect(h.sessions.get(b.id)?.treeParentId).toBeNull();
  });

  it('keeps the tree after a restart', async () => {
    const { h, a, b } = await trio();
    const again = createHarness({ stored: h.store.saved });
    await again.sessions.restore();
    expect(again.sessions.get(b.id)?.treeParentId).toBe(a.id);
  });

  it('frees the children of a chat that is removed', async () => {
    const { h, a, b } = await trio();
    await h.sessions.remove(a.id);
    expect(h.sessions.get(b.id)?.treeParentId).toBeNull();
  });

  it('does not archive the children with their parent', async () => {
    const { h, a, b } = await trio();
    await h.sessions.archive(a.id, true);
    expect(h.sessions.get(b.id)?.archivedAt).toBeNull();
  });
});
