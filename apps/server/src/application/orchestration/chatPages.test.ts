import { describe, expect, it } from 'vitest';
import type { ChatEvent } from '@deck/shared';
import { pageChat } from './chatPages';

const user = (n: number): Extract<ChatEvent, { t: 'user' }> => ({
  t: 'user',
  id: `u${n}`,
  text: `question ${n}`,
  attachments: [],
  at: '2026-01-01T00:00:00.000Z',
});
const reply = (n: number): ChatEvent => ({ t: 'text', id: `a${n}`, text: `answer ${n}` });
const events = [1, 2, 3].flatMap((n): ChatEvent[] => [user(n), reply(n), { t: 'turn-start' }]);

describe('pageChat', () => {
  it('starts at the newest message and skips steps that are not messages', () => {
    const page = pageChat(events, undefined, 2, 100);
    expect(page.messages.map((m) => m.text)).toEqual(['answer 3', 'question 3']);
    expect(page.total).toBe(6);
    expect(page.nextBefore).toBe(4);
  });

  it('continues backward with nextBefore until the start', () => {
    const second = pageChat(events, 4, 2, 100);
    expect(second.messages.map((m) => m.text)).toEqual(['answer 2', 'question 2']);
    const last = pageChat(events, second.nextBefore ?? 0, 2, 100);
    expect(last.messages.map((m) => m.text)).toEqual(['answer 1', 'question 1']);
    expect(last.nextBefore).toBeNull();
  });

  it('cuts every message to the limit', () => {
    const long: ChatEvent = { t: 'text', id: 'x', text: 'z'.repeat(50) };
    const [message] = pageChat([long], undefined, 5, 10).messages;
    expect(message?.text).toBe(`${'z'.repeat(9)}…`);
  });

  it('marks the chat a message came from', () => {
    const sent = { ...user(1), origin: { sessionId: 'other', name: 'Other', calledAt: 'now' } };
    expect(pageChat([sent], undefined, 5, 100).messages[0]?.from).toBe('other');
  });

  it('returns nothing past the start', () => {
    expect(pageChat(events, 0, 5, 100)).toEqual({ messages: [], nextBefore: null, total: 6 });
  });
});
