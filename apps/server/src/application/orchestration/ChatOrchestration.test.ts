import { describe, expect, it } from 'vitest';
import { ChatOrchestration } from './ChatOrchestration';
import { fakeSessions, sessionOf } from './fakeSessions';

function setup() {
  const fake = fakeSessions([
    sessionOf('me', { name: 'Me' }),
    sessionOf('other', { name: 'Other' }),
    sessionOf('foreign', { provider: 'codex' }),
  ]);
  const orchestration = new ChatOrchestration({
    sessions: fake.sessions,
    label: (id) => fake.all.get(id)?.name ?? id,
    now: () => new Date('2026-01-03T00:00:00.000Z'),
  });
  return { ...fake, orchestration };
}

describe('ChatOrchestration', () => {
  it('lists the other chats of the same profile with their state', async () => {
    const { orchestration, busy } = setup();
    busy.add('other');
    expect((await orchestration.list('me')).chats).toEqual([
      { id: 'other', name: 'Other', cwd: '/work/other', responding: true, archived: false },
    ]);
  });

  it('hides archived chats from the plain list', async () => {
    const { orchestration } = setup();
    await orchestration.archive('me', 'other');
    expect((await orchestration.list('me')).chats).toEqual([]);
  });

  describe('search', () => {
    function many() {
      const fake = fakeSessions([
        sessionOf('me'),
        sessionOf('a', { name: 'Reunião de Planejamento', cwd: '/work/site' }),
        sessionOf('b', { name: 'Deploy', cwd: '/work/api' }),
        sessionOf('c', { name: 'Docs', cwd: '/work/docs', archivedAt: '2026-01-01T00:00:00.000Z' }),
      ]);
      fake.firsts.set('b', 'Corrigir o erro de login');
      return new ChatOrchestration({
        sessions: fake.sessions,
        label: (id) => fake.all.get(id)?.name ?? id,
        now: () => new Date(),
      });
    }
    const ids = async (query: string) =>
      (await many().list('me', { query })).chats.map((c) => c.id);

    it('ignores accents and capital letters', async () =>
      expect(await ids('REUNIAO')).toEqual(['a']));
    it('finds by first message and by folder', async () => {
      expect(await ids('login')).toEqual(['b']);
      expect(await ids('work/docs')).toEqual(['c']);
    });
    it('needs every word', async () => {
      expect(await ids('deploy login')).toEqual(['b']);
      expect(await ids('deploy planejamento')).toEqual([]);
    });
    it('also searches archived chats', async () => expect(await ids('docs')).toEqual(['c']));
    it('says so when nothing matches', async () => {
      const result = await many().list('me', { query: 'zzz' });
      expect(result.message).toBe('Nenhuma conversa encontrada para "zzz"');
      expect(result.chats).toEqual([]);
    });
    it('respects the limit but reports the total', async () => {
      const result = await many().list('me', { query: 'work', limit: 2 });
      expect(result.chats).toHaveLength(2);
      expect(result.total).toBe(3);
    });
  });

  it('refuses a chat of another profile', async () => {
    const { orchestration } = setup();
    await expect(orchestration.read('me', 'foreign')).rejects.toThrow('not found');
    await expect(orchestration.send('me', 'foreign', 'hi')).rejects.toThrow('not found');
  });

  it('sends a message marked with the chat it came from', async () => {
    const { orchestration, sent } = setup();
    await orchestration.send('me', 'other', 'please review');
    expect(sent).toEqual([
      {
        id: 'other',
        text: 'please review',
        origin: { sessionId: 'me', name: 'Me', at: '2026-01-03T00:00:00.000Z' },
      },
    ]);
  });

  it('creates a chat that starts with the instructions and returns its id', async () => {
    const { orchestration, sent, all } = setup();
    const { id } = await orchestration.create('me', 'do the thing');
    expect(all.get(id)?.cwd).toBe('/work/me');
    expect(sent[0]).toMatchObject({ id, text: 'do the thing' });
  });

  it('stops chats made by chats at depth 2', async () => {
    const { orchestration } = setup();
    const first = await orchestration.create('me', 'one');
    const second = await orchestration.create(first.id, 'two');
    await expect(orchestration.create(second.id, 'three')).rejects.toThrow('levels deep');
  });

  it('allows at most 10 created chats per chat', async () => {
    const { orchestration } = setup();
    for (let n = 0; n < 10; n += 1) await orchestration.create('me', `task ${n}`);
    await expect(orchestration.create('me', 'one more')).rejects.toThrow('already created 10');
  });

  it('refuses to archive itself or a chat that is answering', async () => {
    const { orchestration, busy } = setup();
    busy.add('other');
    await expect(orchestration.archive('me', 'me')).rejects.toThrow('itself');
    await expect(orchestration.archive('me', 'other')).rejects.toThrow('answering');
    busy.delete('other');
    expect(await orchestration.archive('me', 'other')).toEqual({ id: 'other', archived: true });
    expect(await orchestration.archive('me', 'other', false)).toEqual({
      id: 'other',
      archived: false,
    });
  });
});
