import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { notFound } from '../../../../domain/errors.js';
import { run, runAsync } from '../../../mcp/mcpResult.js';
import { aiClientChatState } from '../../routes/aiClientChatState.js';
import { integrationChatView } from '../../../integration/integrationChatView.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { audited } from './audited.js';

const ID = z.string().min(1).max(128).describe('Chat ID, from list_chats');

/** Reading chats: the list, one chat's events and its settings. */
export function registerChatReadTools(server: McpServer, ctx: AgentMcpContext): void {
  const { deck } = ctx;
  server.registerTool('list_chats', {
    description: 'List the chats of this deck with their ID, name, profile, folder and whether the agent inside is working. Archived chats are left out unless asked for. Chats between integrated clients have agent "integration".',
    inputSchema: { includeArchived: z.boolean().optional().describe('Also list archived chats; defaults to false') },
  }, audited(ctx, 'list_chats', ({ includeArchived }) => run(() => [
    ...deck.sessions.list()
      .filter((chat) => includeArchived === true || chat.archivedAt === null)
      .map((chat) => ({ id: chat.id, name: chat.name, profile: chat.provider, cwd: chat.cwd, status: chat.status, parentId: chat.parentId, archived: chat.archivedAt !== null, lastMessageAt: chat.lastMessageAt })),
    ...(deck.integration?.list() ?? [])
      .filter((chat) => includeArchived === true || chat.archivedAt === null)
      .map(integrationChatView),
  ])));
  server.registerTool('get_chat', {
    description: 'Read the events (messages, tool calls, results) of a chat, a page at a time. Poll with `after` set to the previous nextAfter to follow a running chat.',
    inputSchema: {
      id: ID,
      after: z.number().int().nonnegative().optional().describe('Event position to continue from (the nextAfter of the last page); omitted: the newest events'),
      limit: z.number().int().min(1).max(500).optional().describe('How many events to return, 1 to 500; defaults to 100'),
    },
  }, audited(ctx, 'get_chat', ({ id, after, limit }) => runAsync(() => aiClientChatState(deck, id, { after, limit }))));
  server.registerTool('get_chat_config', {
    description: 'Read the model, effort and auto-compaction setting a chat runs with (and its permission mode, which an agent cannot change).',
    inputSchema: { id: ID },
  }, audited(ctx, 'get_chat_config', ({ id }) => run(() => {
    if (!deck.sessions.get(id)) throw notFound(`Chat ${id}`);
    return deck.sessions.config(id);
  })));
}
