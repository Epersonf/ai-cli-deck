import type { AgentGrant } from '../../../../domain/agents/AgentGrant.js';
import type { Container } from '../../../container.js';

/** What every tool of a paired agent's MCP server needs: the deck, who the agent is, and where it may create chats. */
export interface AgentMcpContext {
  deck: Container;
  grant: AgentGrant;
  folders(): readonly string[];
}
