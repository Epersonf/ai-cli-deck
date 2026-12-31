import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { CHAT_OBSERVER_GUIDE, INTEGRATION_GUIDE, SUBSCRIPTION_GUIDE } from '@deck/shared';
import { covers } from '../../../../domain/agents/covers.js';
import type { AgentGrant } from '../../../../domain/agents/AgentGrant.js';
import type { Container } from '../../../container.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { hasFullAccess } from './hasFullAccess.js';
import { registerAddMcpTool } from './registerAddMcpTool.js';
import { registerChatReadTools } from './registerChatReadTools.js';
import { registerCreateTool } from './registerCreateTool.js';
import { registerFileTools } from './registerFileTools.js';
import { registerGitTools } from './registerGitTools.js';
import { registerModelTool } from './registerModelTool.js';
import { registerSubscriptionTools } from './registerSubscriptionTools.js';
import { registerServerLogTool } from './registerServerLogTool.js';
import { registerSendTools } from './registerSendTools.js';
import { agentRoutineTools } from '../../../agent/agentRoutineTools.js';
import { registerRoutineTools } from '../../../mcp/routineTools.js';

const INSTRUCTIONS = 'Orchestrate chats of this deck: list them, read their events and recent server errors, send messages, stop runs and create chats. You only see the tools your approved scopes allow. Changing the permission mode of a chat, and creating chats outside the allowed folders, need full access.';
const GUIDE = `${INSTRUCTIONS}\n\n${INTEGRATION_GUIDE}\n\n${SUBSCRIPTION_GUIDE}\n\n${CHAT_OBSERVER_GUIDE}`;

/** The MCP server of one paired agent: only the tools its approved scopes allow, and never secrets, phone, memory or approvals. */
export function agentMcpServer(deck: Container, grant: AgentGrant, folders: () => readonly string[]): McpServer {
  const server = new McpServer({ name: 'deck-agent', version: '1.0.0' }, { instructions: GUIDE });
  const ctx: AgentMcpContext = { deck, grant, folders };
  if (covers(grant.scopes, 'read')) {
    registerChatReadTools(server, ctx);
    registerModelTool(server, ctx);
    registerGitTools(server, ctx);
    registerServerLogTool(server, ctx);
    if (deck.subscriptions) registerSubscriptionTools(server, ctx, deck.subscriptions);
  }
  if (covers(grant.scopes, 'files')) registerFileTools(server, ctx);
  if (covers(grant.scopes, 'send')) registerSendTools(server, ctx);
  if (covers(grant.scopes, 'create')) registerCreateTool(server, ctx);
  if (hasFullAccess(ctx)) {
    registerAddMcpTool(server, ctx);
    const routines = agentRoutineTools(deck.routines, null);
    if (routines.createRoutine && routines.listRoutines && routines.deleteRoutine && routines.runRoutine)
      registerRoutineTools(server, { createRoutine: routines.createRoutine, listRoutines: routines.listRoutines, deleteRoutine: routines.deleteRoutine, runRoutine: routines.runRoutine });
  }
  if (grant.scopes.length === 0) {
    // An agent without scopes still gets a valid, empty tool list instead of "method not found".
    server.server.registerCapabilities({ tools: {} });
    server.server.setRequestHandler(ListToolsRequestSchema, () => ({ tools: [] }));
  }
  return server;
}
