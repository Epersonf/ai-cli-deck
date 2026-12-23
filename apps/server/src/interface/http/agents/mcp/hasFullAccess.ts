import type { AgentMcpContext } from './AgentMcpContext.js';

/** Whether the agent behind this MCP session has full access (the Deck token's power). */
export const hasFullAccess = (ctx: AgentMcpContext): boolean => ctx.grant.scopes.includes('full');
