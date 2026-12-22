import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../testing/harness.js';

async function family() {
  const h = createHarness();
  const parent = await h.sessions.create(agentBody());
  const busy = await h.sessions.create({ ...agentBody(), parentId: parent.id });
  const idle = await h.sessions.create({ ...agentBody(), parentId: parent.id });
  await h.sessions.send(busy.id, 'long running task');
  await new Promise((resolve) => setTimeout(resolve, 10));
  return { h, parent, busy, idle };
}

describe('archiving a chat that has children', () => {
  it('leaves a child that is still working active and archives the idle ones', async () => {
    const { h, parent, busy, idle } = await family();
    expect(h.sessions.get(busy.id)?.status).toBe('working');
    await h.sessions.archive(parent.id, true);
    expect(h.sessions.get(parent.id)?.archivedAt).not.toBeNull();
    expect(h.sessions.get(idle.id)?.archivedAt).not.toBeNull();
    expect(h.sessions.get(busy.id)?.archivedAt).toBeNull();
    expect(h.sessions.workingChildren(parent.id)).toEqual([busy.id]);
  });

  it('restoring the parent brings every child back', async () => {
    const { h, parent, busy, idle } = await family();
    await h.sessions.archive(parent.id, true);
    await h.sessions.archive(parent.id, false);
    for (const id of [parent.id, busy.id, idle.id]) expect(h.sessions.get(id)?.archivedAt).toBeNull();
  });

  it('archives all children when none is working', async () => {
    const h = createHarness();
    const parent = await h.sessions.create(agentBody());
    const kid = await h.sessions.create({ ...agentBody(), parentId: parent.id });
    await h.sessions.archive(parent.id, true);
    expect(h.sessions.get(kid.id)?.archivedAt).not.toBeNull();
    expect(h.sessions.workingChildren(parent.id)).toEqual([]);
  });
});
