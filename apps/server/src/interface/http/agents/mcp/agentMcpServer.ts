import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import type { AgentGrant } from '../../../../domain/agents/AgentGrant.js';
import type { Container } from '../../../container.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { registerChatReadTools } from './registerChatReadTools.js';
import { registerCreateTool } from './registerCreateTool.js';
import { registerFileTools } from './registerFileTools.js';
import { registerGitTools } from './registerGitTools.js';
import { registerModelTool } from './registerModelTool.js';
import { registerSendTools } from './registerSendTools.js';

const INSTRUCTIONS = 'Orchestrate chats of this deck: list them, read their events, send messages, stop runs and create chats. You only see the tools your approved scopes allow. The permission mode of a chat is never yours to change.';

/** The MCP server of one paired agent: only the tools its approved scopes allow, and never secrets, phone, memory or approvals. */
export function agentMcpServer(deck: Container, grant: AgentGrant, folders: () => readonly string[]): McpServer {
  const server = new McpServer({ name: 'deck-agent', version: '1.0.0' }, { instructions: INSTRUCTIONS });
  const ctx: AgentMcpContext = { deck, grant, folders };
  if (grant.scopes.includes('read')) {
    registerChatReadTools(server, ctx);
    registerModelTool(server, ctx);
    registerGitTools(server, ctx);
  }
  if (grant.scopes.includes('files')) registerFileTools(server, ctx);
  if (grant.scopes.includes('send')) registerSendTools(server, ctx);
  if (grant.scopes.includes('create')) registerCreateTool(server, ctx);
  if (grant.scopes.length === 0) {
    // An agent without scopes still gets a valid, empty tool list instead of "method not found".
    server.server.registerCapabilities({ tools: {} });
    server.server.setRequestHandler(ListToolsRequestSchema, () => ({ tools: [] }));
  }
  return server;
}
