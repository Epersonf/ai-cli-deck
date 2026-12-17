import { describe, expect, it } from 'vitest';
import type { ChatEvent } from '@deck/shared';
import { ChatOrchestration } from './ChatOrchestration';
import { deepSearch } from './deepSearch';
import { fakeSessions, sessionOf } from './fakeSessions';

const said = (text: string): ChatEvent[] => [
  { t: 'user', id: 'u', text: 'hello', attachments: [], at: 'x' },
  { t: 'text', id: 'a', text },
];

function setup(count = 3) {
  const fake = fakeSessions([
    sessionOf('me'),
    ...Array.from({ length: count }, (_, n) =>
      sessionOf(`c${n}`, { name: `Chat ${n}`, lastMessageAt: `2026-01-0${n + 1}T00:00:00.000Z` }),
    ),
  ]);
  let clock = 0;
  const orchestration = new ChatOrchestration({
    sessions: fake.sessions,
    label: (id) => fake.all.get(id)?.name ?? id,
    now: () => new Date(),
    clock: () => clock,
  });
  const deep = (query: string, limit?: number) =>
    orchestration.list('me', { query, deep: true, ...(limit && { limit }) });
  return { ...fake, orchestration, deep, tick: (ms: number) => (clock += ms) };
}

describe('deep search', () => {
  it('finds words in the text ignoring accents and capitals, with position and excerpt', async () => {
    const { events, deep } = setup();
    events.set('c1', said('Decidimos a MIGRAÇÃO do banco para amanhã'));
    const { deep: result } = await deep('migracao banco');
    expect(result?.found).toHaveLength(1);
    expect(result?.found[0]).toMatchObject({
      id: 'c1',
      position: 1,
      role: 'assistant',
      name: 'Chat 1',
    });
    expect(result?.found[0]?.excerpt).toContain('MIGRAÇÃO do banco');
  });

  it('needs all the words in the SAME message', async () => {
    const { events, deep } = setup();
    events.set('c0', [
      { t: 'text', id: 'a', text: 'only alpha here' },
      { t: 'text', id: 'b', text: 'only beta here' },
    ]);
    expect((await deep('alpha beta')).deep?.found).toEqual([]);
  });

  it('cuts the excerpt to about 160 characters around the word', async () => {
    const { events, deep } = setup();
    events.set('c0', said(`${'x '.repeat(200)}needle${' y'.repeat(200)}`));
    const found = (await deep('needle')).deep?.found[0];
    expect(found?.excerpt).toContain('needle');
    expect(found?.excerpt.length).toBeLessThanOrEqual(162);
  });

  it('goes newest chat first and marks those that matched by name instead of repeating them', async () => {
    const { events, deep, read } = setup();
    events.set('c0', said('deploy notes'));
    const result = await deep('chat 2 deploy');
    expect(result.chats).toEqual([]);
    const byName = await deep('chat');
    expect(byName.chats.every((c) => c.matchedByName === true)).toBe(true);
    expect(byName.deep?.looked).toBe(0);
    read.length = 0;
    await deep('deploy');
    expect(read).toEqual(['c2', 'c1', 'c0']);
  });

  it('stops at the chat limit and says how far it looked', async () => {
    const fake = fakeSessions([
      sessionOf('me'),
      ...Array.from({ length: 160 }, (_, n) => sessionOf(`c${n}`)),
    ]);
    const result = await deepSearch(
      fake.sessions,
      fake.sessions.list().filter((s) => s.id !== 'me'),
      'zzz',
      { maxChats: 150, maxMs: 20_000, maxMatches: 30 },
      () => 0,
    );
    expect(result.looked).toBe(150);
    expect(result.of).toBe(160);
    expect(result.notice).toBe(
      'Olhei 150 de 160 conversas (o limite foi atingido); refine a busca.',
    );
  });

  it('stops when time runs out and says so', async () => {
    const { sessions, all } = setup(5);
    let clock = 0;
    const result = await deepSearch(
      sessions,
      [...all.values()].filter((s) => s.id !== 'me'),
      'zzz',
      { maxChats: 150, maxMs: 20_000, maxMatches: 30 },
      () => ((clock += 12_000), clock),
    );
    expect(result.stoppedBy).toBe('time');
    expect(result.looked).toBeLessThan(5);
    expect(result.notice).toMatch(/Olhei \d de 5 conversas \(o tempo acabou\); refine a busca\./);
  });

  it('says everything was looked at, and that nothing was found', async () => {
    const { deep } = setup();
    const result = await deep('nonexistentword');
    expect(result.deep?.notice).toBe('Olhei todas as 3 conversas.');
    expect(result.message).toBe('Nenhuma conversa encontrada para "nonexistentword"');
  });

  it('stops after enough matches', async () => {
    const { events, deep } = setup();
    for (const id of ['c0', 'c1', 'c2']) events.set(id, said('shared topic'));
    const result = await deep('topic', 2);
    expect(result.deep?.found).toHaveLength(2);
    expect(result.deep?.stoppedBy).toBe('matches');
  });
});
