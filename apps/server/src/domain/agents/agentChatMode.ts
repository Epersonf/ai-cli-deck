import { AGENT_MODES, type AgentFeatures, type AgentKind, type PermissionMode } from '@deck/shared';

interface ModeSource {
  readonly agent: AgentKind;
  readonly features?: Pick<AgentFeatures, 'modes'>;
}

/**
 * The mode of a chat created by a paired agent: automatic wherever the profile offers it
 * (never manual, never bypass); a profile without it keeps asking the owner.
 */
export function agentChatMode(provider: ModeSource): PermissionMode {
  const modes = provider.features?.modes ?? AGENT_MODES[provider.agent] ?? [];
  return modes.includes('auto') ? 'auto' : 'default';
}
