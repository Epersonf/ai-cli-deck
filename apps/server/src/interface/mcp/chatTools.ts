import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { AgentTools } from '../agent/agentTools.js';
import { run, runAsync } from './mcpResult.js';

/** Creates and coordinates chats; page reads so one agent cannot flood another's context. */
export function registerChatTools(server: McpServer, tools: AgentTools, compact: boolean): void {
  server.registerTool('create_chat', {
    description:
      'Create a child chat in your profile and start it with instructions. It inherits your model and permission mode. Limit: 10 chats, 2 levels deep.',
    inputSchema: {
      instructions: z.string().min(1).max(20000),
      title: z.string().max(200).optional(),
      cwd: z.string().min(1).max(1000).optional(),
    },
  }, ({ instructions, title, cwd }) => runAsync(() => tools.createChat(instructions, title, cwd)));
  server.registerTool('send_to_chat', {
    description:
      'Send an instruction or follow-up to another chat in your profile. It is attributed to this chat and queued if that agent is busy.',
    inputSchema: { id: z.string().min(1).max(100), text: z.string().min(1).max(20000) },
  }, ({ id, text }) => runAsync(() => tools.sendToChat(id, text)));
  server.registerTool('list_chats', {
    description: 'List chats in your profile. Paginate with nextOffset.',
    inputSchema: {
      offset: z.number().int().nonnegative().optional(),
      limit: z.number().int().min(1).max(100).optional(),
    },
  }, ({ offset, limit }) => run(() => tools.listChats(offset ?? 0, limit ?? (compact ? 20 : 50))));
  server.registerTool('read_chat', {
    description:
      'Read text messages from another chat. First call returns the newest page. Continue with before from the result. Messages cap at 1500 chars by default.',
    inputSchema: {
      id: z.string().min(1).max(100),
      before: z.number().int().nonnegative().optional(),
      limit: z.number().int().min(1).max(20).optional(),
      maxChars: z.number().int().min(100).max(6000).optional(),
    },
  }, ({ id, before, limit, maxChars }) =>
    runAsync(() => tools.readChat(id, before, limit ?? 5, maxChars ?? 1500)),
  );
}
