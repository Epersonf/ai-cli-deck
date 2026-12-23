import type { AgentScope } from './AgentScope.js';

export const AGENT_SCOPES = ['read', 'files', 'send', 'create'] as const satisfies readonly AgentScope[];
