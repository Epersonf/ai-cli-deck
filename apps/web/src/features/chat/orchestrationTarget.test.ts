import { describe, expect, it } from 'vitest';
import { orchestrationTarget } from './orchestrationTarget';

describe('orchestrationTarget', () => {
  it('reads the chat from the input of the tools that act on a chat', () => {
    for (const name of ['read_chat', 'archive_chat', 'notify_when_done', 'link_chat'])
      expect(orchestrationTarget(`mcp__deck__${name}`, { chat: 'c1' }, '')).toEqual({
        chatId: 'c1',
        at: null,
      });
  });

  it('send_to_chat points at the message by when it was sent', () => {
    expect(
      orchestrationTarget('mcp__deck__send_to_chat', { chat: 'c1' }, '{"sent":true,"at":"T"}'),
    ).toEqual({ chatId: 'c1', at: 'T' });
  });

  it('create_chat takes the new chat from the result', () => {
    expect(
      orchestrationTarget('mcp__deck__create_chat', { instructions: 'x' }, '{"id":"n1","at":"T"}'),
    ).toEqual({ chatId: 'n1', at: 'T' });
  });

  it('has no target while the call runs, after an error, or for other tools', () => {
    expect(orchestrationTarget('mcp__deck__create_chat', {}, '')).toBeNull();
    expect(orchestrationTarget('mcp__deck__create_chat', {}, 'Chat refused')).toBeNull();
    expect(orchestrationTarget('mcp__deck__list_chats', { query: 'a' }, '{}')).toBeNull();
    expect(orchestrationTarget('Bash', { chat: 'x' }, '')).toBeNull();
  });

  it('still opens the chat when the send result is unreadable', () => {
    expect(orchestrationTarget('mcp__deck__send_to_chat', { chat: 'c1' }, 'oops')).toEqual({
      chatId: 'c1',
      at: null,
    });
  });
});
