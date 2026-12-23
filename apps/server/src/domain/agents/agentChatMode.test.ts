import { describe, expect, it } from 'vitest';
import { agentChatMode } from './agentChatMode.js';

describe('mode of a chat created by a paired agent', () => {
  it('is automatic (never manual, never bypass) wherever the profile offers it', () => {
    expect(agentChatMode({ agent: 'claude' })).toBe('auto');
    expect(agentChatMode({ agent: 'codex', features: { modes: ['plan', 'auto', 'default'] } })).toBe('auto');
  });

  it('falls back to asking when the profile has no automatic mode', () => {
    expect(agentChatMode({ agent: 'codex' })).toBe('default');
    expect(agentChatMode({ agent: 'claude', features: { modes: ['default', 'plan'] } })).toBe('default');
  });
});
