import type { AgentScope } from './AgentScope.js';

export const AGENT_SCOPES = ['read', 'files', 'send', 'create', 'full'] as const satisfies readonly AgentScope[];
