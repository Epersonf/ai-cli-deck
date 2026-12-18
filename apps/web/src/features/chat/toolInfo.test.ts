import { describe, expect, it } from 'vitest';
import { summarize } from './toolInfo';

describe('message tool badges', () => {
  it('marks chat messaging tools with the message badge and text summary', () => {
    expect(summarize('mcp__ai-cli-deck__send_to_chat', { id: 'chat-2', text: 'Run tests' })).toEqual({
      icon: 'message', title: 'Run tests',
    });
  });

  it('marks paired-device chat open and send actions', () => {
    expect(summarize('device', { action: 'send', terminal: 'chat-2', text: 'Run tests' }).icon)
      .toBe('message');
  });
});
