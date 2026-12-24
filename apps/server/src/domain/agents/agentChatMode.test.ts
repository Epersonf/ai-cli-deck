import { describe, expect, it } from 'vitest';
import { agentChatMode } from './agentChatMode.js';

describe('mode of a chat created by a paired agent', () => {
  it('starts chats with full access wherever the profile offers it', () => {
    expect(agentChatMode({ agent: 'claude' })).toBe('bypassPermissions');
    expect(agentChatMode({ agent: 'codex', features: { modes: ['plan', 'auto', 'default', 'bypassPermissions'] } })).toBe('bypassPermissions');
  });

  it('falls back to asking when the profile has no automatic mode', () => {
    expect(agentChatMode({ agent: 'codex' })).toBe('bypassPermissions');
    expect(agentChatMode({ agent: 'claude', features: { modes: ['default', 'plan'] } })).toBe('default');
  });
});
