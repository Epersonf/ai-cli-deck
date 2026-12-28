import { EffortSchema, type AgentKind, type Effort, type PermissionMode } from './agent.js';

/** Compatibility defaults for legacy JSON profiles; plugins advertise their own features. */
export const AGENT_MODES: Record<AgentKind, readonly PermissionMode[]> = {
  claude: ['auto', 'default', 'acceptEdits', 'plan', 'bypassPermissions'],
  codex: ['plan', 'default', 'auto', 'bypassPermissions'],
  antigravity: ['default', 'acceptEdits', 'plan', 'bypassPermissions'],
  grok: ['default', 'acceptEdits', 'bypassPermissions'],
  opencode: ['default', 'acceptEdits', 'plan'],
};
export const AGENT_EFFORTS: Record<AgentKind, readonly Effort[]> = {
  claude: EffortSchema.options,
  codex: ['low', 'medium', 'high', 'xhigh'],
  antigravity: EffortSchema.options,
  grok: ['low', 'medium', 'high', 'xhigh'],
  opencode: EffortSchema.options,
};
