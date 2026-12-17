import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { OrchestrationTools } from '../agent/orchestrationTools.js';
import { run, runAsync } from './mcpResult.js';

const chat = z.string().min(1).describe('Id of the other chat (from list_chats)');

/** Tools to work with the other chats of the same profile: find, read, start, message, link, archive, wait. */
export function registerOrchestrationTools(server: McpServer, tools: OrchestrationTools): void {
  server.registerTool(
    'list_chats',
    {
      description:
        'Find the other chats of your profile (id, name, folder, responding or not). ' +
        'PREFER searching with `query` over listing many chats: it matches name, first message and folder, ' +
        'ignoring accents and capitals, and every word must appear. With `deep: true` it also looks inside the ' +
        'messages (user and assistant; all words in the same message), newest chats first, up to 150 chats or 20 s, ' +
        'and says how far it looked; each hit has a position #N: read around it with read_chat before = N + 3. ' +
        'Without `query` it lists the open chats only. `limit` default 30, max 100.',
      inputSchema: {
        query: z.string().max(200).optional(),
        deep: z.boolean().optional().describe('Search inside the messages (needs query)'),
        limit: z.number().int().min(1).max(100).optional(),
      },
    },
    ({ query, deep, limit }) => runAsync(() => tools.listChats(query, limit, deep)),
  );
  server.registerTool(
    'read_chat',
    {
      description:
        'Read another chat page by page, newest message first, each message cut short. ' +
        'Pass nextBefore of the previous page as `before` to read earlier messages. Positions are 0-based.',
      inputSchema: {
        chat,
        before: z.number().int().nonnegative().optional(),
        limit: z.number().int().min(1).max(30).optional(),
      },
    },
    ({ chat: id, before, limit }) => runAsync(() => tools.readChat(id, before, limit)),
  );
  server.registerTool(
    'create_chat',
    {
      description:
        'Start a new chat of your profile with these instructions; it begins answering by itself. Returns its id. ' +
        'By default the new chat starts as a child of yours in the chat tree; pass as_child: false to start it ' +
        'loose, with no parent (link_chat can place it later). ' +
        'Limits: chats made this way may nest only 2 levels deep, and a chat may create at most 10. ' +
        'Use notify_when_done or read_chat to follow it.',
      inputSchema: {
        instructions: z
          .string()
          .min(1)
          .describe('The first message: complete, the new chat cannot see this one'),
        cwd: z.string().optional().describe('Absolute folder; defaults to yours'),
        as_child: z
          .boolean()
          .optional()
          .describe('Start as a child of this chat in the chat tree (default true); false = loose'),
      },
    },
    ({ instructions, cwd, as_child }) =>
      runAsync(() => tools.createChat(instructions, cwd, as_child)),
  );
  server.registerTool(
    'send_to_chat',
    {
      description:
        'Send a message to another chat. If it is answering, the message joins its turn. ' +
        'The receiver sees it marked as coming from your chat.',
      inputSchema: { chat, text: z.string().min(1) },
    },
    ({ chat: id, text }) => runAsync(() => tools.sendToChat(id, text)),
  );
  server.registerTool(
    'notify_when_done',
    {
      description:
        'Ask to be told when another chat that is answering now finishes for good (no answer, background task or ' +
        'permission pending). You then get a message with the end of its last answer. Works once; at most 10 pending ' +
        'per chat; not for yourself. After calling it, end your turn instead of polling.',
      inputSchema: { chat },
    },
    ({ chat: id }) => run(() => tools.notifyWhenDone(id)),
  );
  server.registerTool(
    'link_chat',
    {
      description:
        'Place chats in the chat tree shown in the chat list. relation "child": THIS chat goes under the other ' +
        '(the other becomes its parent). relation "parent": the OTHER chat goes under this one (it becomes your ' +
        'child). Chats made with create_chat are already your children. With chat: null, THIS chat is set free ' +
        'from its parent and becomes top level (relation is ignored). Refused for yourself and when it would ' +
        'make a loop (a chat under its own descendant).',
      inputSchema: {
        chat: chat.nullable().describe('Id of the other chat, or null to set THIS chat free'),
        relation: z.enum(['child', 'parent']).optional().describe('Needed unless chat is null'),
      },
    },
    ({ chat: id, relation }) => runAsync(() => tools.linkChat(id, relation)),
  );
  server.registerTool(
    'archive_chat',
    {
      description:
        'Archive another chat (or restore it with archived: false). Refused for yourself and for a chat that is answering.',
      inputSchema: { chat, archived: z.boolean().optional() },
    },
    ({ chat: id, archived }) => runAsync(() => tools.archiveChat(id, archived)),
  );
}
