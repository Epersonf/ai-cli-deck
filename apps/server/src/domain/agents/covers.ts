import type { AgentScope } from './AgentScope.js';

/** Whether approved scopes allow a scope: full access is everything the Deck token can do, so it covers every scope. */
export const covers = (scopes: readonly AgentScope[], needed: AgentScope): boolean => scopes.includes('full') || scopes.includes(needed);
