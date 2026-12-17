import { describe, expect, it } from 'vitest';
import { ChatOrchestration } from './ChatOrchestration';
import { fakeSessions, sessionOf } from './fakeSessions';

function setup() {
  const fake = fakeSessions([
    sessionOf('me'),
    sessionOf('other'),
    sessionOf('foreign', { provider: 'codex' }),
  ]);
  const orchestration = new ChatOrchestration({
    sessions: fake.sessions,
    label: (id) => id,
    now: () => new Date('2026-01-03T00:00:00.000Z'),
  });
  return { ...fake, orchestration };
}

describe('chat links', () => {
  it('puts a created chat under its creator and says when it was sent', async () => {
    const { orchestration, all } = setup();
    const made = await orchestration.create('me', 'do it');
    expect(all.get(made.id)?.treeParentId).toBe('me');
    expect(made.at).toBe('2026-01-03T00:00:00.000Z');
  });

  it('starts a chat loose when asChild is false', async () => {
    const { orchestration, all } = setup();
    const made = await orchestration.create('me', 'do it', undefined, false);
    expect(all.get(made.id)?.treeParentId).toBeNull();
  });

  it('says when a message was sent', async () => {
    const { orchestration } = setup();
    expect(await orchestration.send('me', 'other', 'hi')).toEqual({
      sent: true,
      at: '2026-01-03T00:00:00.000Z',
    });
  });

  it('relation child puts this chat under the other', async () => {
    const { orchestration, all } = setup();
    await orchestration.link('me', 'other', 'child');
    expect(all.get('me')?.treeParentId).toBe('other');
  });

  it('relation parent puts the other chat under this one', async () => {
    const { orchestration, all } = setup();
    await orchestration.link('me', 'other', 'parent');
    expect(all.get('other')?.treeParentId).toBe('me');
  });

  it('sets this chat free with no target', async () => {
    const { orchestration, all } = setup();
    await orchestration.link('me', 'other', 'child');
    expect(await orchestration.link('me', null)).toEqual({ id: 'me', treeParentId: null });
    expect(all.get('me')?.treeParentId).toBeNull();
  });

  it('setting free a chat that is already loose changes nothing', async () => {
    const { orchestration, all } = setup();
    expect(await orchestration.link('me', null)).toEqual({ id: 'me', treeParentId: null });
    expect(all.get('me')?.treeParentId).toBeNull();
  });

  it('refuses itself, other profiles and loops', async () => {
    const { orchestration } = setup();
    await expect(orchestration.link('me', 'me', 'child')).rejects.toThrow(/itself/);
    await expect(orchestration.link('me', 'foreign', 'child')).rejects.toThrow(/not found/i);
    await orchestration.link('me', 'other', 'parent');
    await expect(orchestration.link('me', 'other', 'child')).rejects.toThrow(/loop/i);
  });
});
