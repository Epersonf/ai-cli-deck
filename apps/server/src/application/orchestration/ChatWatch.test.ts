import { describe, expect, it } from 'vitest';
import { ChatWatch } from './ChatWatch';
import { fakeSessions, sessionOf } from './fakeSessions';

function setup(extra: string[] = []) {
  const fake = fakeSessions([
    sessionOf('me'),
    sessionOf('worker'),
    ...extra.map((id) => sessionOf(id)),
  ]);
  let settled: (id: string) => void = () => undefined;
  const watch = new ChatWatch({
    sessions: fake.sessions,
    settle: { subscribe: (fn) => ((settled = fn), () => undefined) },
    label: (id) => id,
    now: () => new Date('2026-01-03T00:00:00.000Z'),
  });
  watch.start();
  const finish = async (id: string) => {
    fake.busy.delete(id);
    settled(id);
    await new Promise((r) => setTimeout(r, 0));
  };
  return { ...fake, watch, finish };
}

describe('ChatWatch', () => {
  it('messages the asker once, with the end of the last answer, when the chat finishes', async () => {
    const { watch, busy, sent, finish } = setup();
    busy.add('worker');
    watch.watch('me', 'worker');
    await finish('worker');
    await finish('worker');
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ id: 'me', origin: { sessionId: 'worker' } });
    expect(sent[0]?.text).toContain('answer of worker');
  });

  it('cuts the answer to about 800 characters', async () => {
    const { watch, busy, sent, sessions, finish } = setup();
    sessions.lastAnswer = () => 'x'.repeat(5000);
    busy.add('worker');
    watch.watch('me', 'worker');
    await finish('worker');
    expect(sent[0]?.text.length).toBeLessThan(1000);
  });

  it('refuses waiting for itself and for a chat that is not answering', () => {
    const { watch, busy } = setup();
    busy.add('me');
    expect(() => watch.watch('me', 'me')).toThrow('itself');
    expect(() => watch.watch('me', 'worker')).toThrow('not answering');
  });

  it('allows at most 10 pending requests per chat', () => {
    const ids = Array.from({ length: 11 }, (_, n) => `w${n}`);
    const { watch, busy } = setup(ids);
    ids.forEach((id) => busy.add(id));
    ids.slice(0, 10).forEach((id) => watch.watch('me', id));
    expect(() => watch.watch('me', 'w10')).toThrow('At most 10');
  });
});
