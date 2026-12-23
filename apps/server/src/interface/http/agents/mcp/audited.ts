import type { AgentMcpContext } from './AgentMcpContext.js';

/** Journals a tool call of the agent next to its other actions, then runs it. */
export function audited<A extends unknown[], R>(ctx: AgentMcpContext, tool: string, action: (...args: A) => R): (...args: A) => R {
  return (...args) => {
    ctx.deck.agentPairing.record({ kind: 'action', nodeId: ctx.grant.node.id, detail: `mcp ${tool}` });
    return action(...args);
  };
}
