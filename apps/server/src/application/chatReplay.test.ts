import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { chatReplay } from './chatReplay.js';

const origin = { from: 'Codex', cwd: '/work', date: new Date('2026-12-04T10:00:00Z') };
const at = '2026-12-04T10:00:00Z';
const events: ChatEvent[] = [
  { t: 'user', id: 'u1', text: 'first question', attachments: [], at },
  { t: 'text', id: 'a1', text: 'first answer' },
  { t: 'user', id: 'u2', text: 'second question', attachments: [], at },
];

describe('chatReplay', () => {
  it('writes out what came before the message and then the message itself', () => {
    const prompt = chatReplay(() => events, origin)('u2', 'second question');
    expect(prompt).toContain('first question');
    expect(prompt).toContain('first answer');
    expect(prompt.endsWith('second question')).toBe(true);
    expect(prompt.indexOf('first answer')).toBeLessThan(prompt.lastIndexOf('second question'));
  });

  it('leaves the message alone when nothing came before it', () => {
    expect(chatReplay(() => events, origin)('u1', 'first question')).toBe('first question');
  });

  it('leaves the message alone when it is not in the chat', () => {
    expect(chatReplay(() => events, origin)('missing', 'hello')).toBe('hello');
  });
});
