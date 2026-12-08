import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { ChatWindow } from './ChatWindow.js';

const user = (id: string): ChatEvent => ({ t: 'user', id, text: id, attachments: [], at: '' });
const tool = (id: string): ChatEvent => ({ t: 'tool', id, name: 'Bash', input: {} });
const result = (id: string): ChatEvent => ({ t: 'tool-result', id, output: '', isError: false });
const end = (): ChatEvent => ({ t: 'turn-end', error: null, costUsd: null, durationMs: null });
const ids = (events: ChatEvent[]): string[] => events.map((e) => ('id' in e ? e.id : e.t));

// Three turns: u1 t1 r1 end | u2 end | u3 t3 r3 end
const chat: ChatEvent[] = [
  user('u1'),
  tool('t1'),
  result('t1'),
  end(),
  user('u2'),
  end(),
  user('u3'),
  tool('t3'),
  result('t3'),
  end(),
];

describe('ChatWindow', () => {
  it('shows the newest steps, starting at the message that opens their turn', () => {
    const page = new ChatWindow(3).of(chat); // would start in the middle of turn 3
    expect(ids(page.events)).toEqual(['u3', 't3', 't3', 'turn-end']);
    expect(page.start).toBe(6);
  });

  it('shows the steps before a position, ending where the newer ones begin', () => {
    const newest = new ChatWindow(3).of(chat);
    const older = new ChatWindow(3).of(chat, newest.start);
    expect(ids(older.events)).toEqual(['u2', 'turn-end']);
    expect(older.start).toBe(4);
    const oldest = new ChatWindow(3).of(chat, older.start);
    expect(ids(oldest.events)).toEqual(['u1', 't1', 't1', 'turn-end']);
    expect(oldest.start).toBe(0);
  });

  it('shows a short conversation whole', () => {
    const page = new ChatWindow(50).of(chat);
    expect(page.events).toHaveLength(chat.length);
    expect(page.start).toBe(0);
  });

  it('goes back to the message of a turn that is longer than the limit', () => {
    const long = [user('a'), tool('1'), tool('2'), tool('3'), tool('4'), end()];
    expect(new ChatWindow(2).of(long).start).toBe(0);
  });

  it('keeps a pending permission with its turn', () => {
    const asked: ChatEvent[] = [
      user('u1'),
      end(),
      user('u2'),
      { t: 'permission', id: 'p', tool: 'Bash', input: {}, canAlways: false, reason: null },
    ];
    expect(ids(new ChatWindow(1).of(asked).events)).toEqual(['u2', 'p']);
  });

  it('returns nothing before the first step or for a position past the end', () => {
    expect(new ChatWindow(3).of(chat, 0).events).toEqual([]);
    expect(new ChatWindow(3).of(chat, 999).start).toBe(6);
    expect(new ChatWindow(3).of(chat, -4).events).toEqual([]);
  });
});
