import { describe, expect, it } from 'vitest';
import { chatSignalNotification } from './chatSignal.js';

const base = { chatId: 'be03b73d', chatTitle: 'Scotus', at: 1000, seq: 1 };

describe('chat signal notification', () => {
  it('turn end: title, id first in the body, summary on its own line', () => {
    expect(chatSignalNotification({ ...base, signal: 'turn-end', summary: 'All done.' })).toEqual({
      title: 'deck:turn-end',
      text: 'chat=be03b73d status=idle titulo=Scotus\nAll done.',
      key: 'be03b73d:turn-end:1000:1',
    });
  });

  it('error', () => {
    const n = chatSignalNotification({ ...base, signal: 'error', summary: 'Not logged in' });
    expect([n.title, n.text.split('\n')[0]]).toEqual(['deck:error', 'chat=be03b73d status=error titulo=Scotus']);
  });

  it('approval', () => {
    const n = chatSignalNotification({ ...base, signal: 'approval', summary: 'Needs approval: Bash' });
    expect([n.title, n.text]).toEqual(['deck:approval', 'chat=be03b73d status=approval titulo=Scotus\nNeeds approval: Bash']);
  });

  it('keys differ for different events of one chat, even in the same millisecond', () => {
    const a = chatSignalNotification({ ...base, signal: 'turn-end', summary: '' });
    const b = chatSignalNotification({ ...base, signal: 'error', summary: '' });
    const c = chatSignalNotification({ ...base, signal: 'error', summary: '', seq: 2 });
    expect(new Set([a.key, b.key, c.key]).size).toBe(3);
  });

  it('keeps title and summary on one line each and short', () => {
    const n = chatSignalNotification({ ...base, signal: 'turn-end', chatTitle: 'a\nb', summary: 'x'.repeat(500) });
    expect(n.text.split('\n')).toHaveLength(2);
    expect(n.text.split('\n')[0]).toBe('chat=be03b73d status=idle titulo=a b');
    expect(n.text.split('\n')[1]).toHaveLength(200);
  });

  it('has no summary line when there is none', () => {
    expect(chatSignalNotification({ ...base, signal: 'turn-end', summary: ' ' }).text).toBe('chat=be03b73d status=idle titulo=Scotus');
  });
});
