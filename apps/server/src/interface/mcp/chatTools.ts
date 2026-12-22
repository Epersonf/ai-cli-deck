import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { AgentTools } from '../agent/agentTools.js';
import { ChatParamsSchema } from '../../application/chatParams.js';
import { run, runAsync } from './mcpResult.js';

/** Creates and coordinates chats; page reads so one agent cannot flood another's context. */
export function registerChatTools(server: McpServer, tools: AgentTools, compact: boolean): void {
  server.registerTool(
    'create_chat',
    {
      description:
        'Create a child chat in this or another profile and start it with instructions. Use list_profiles to choose a profile. Same-profile chats inherit settings; other profiles use their defaults. Limit: 10 chats, 2 levels deep.',
      inputSchema: {
        instructions: z.string().min(1).max(20000),
        title: z.string().max(200).optional(),
        cwd: z.string().min(1).max(1000).optional(),
        profile: z
          .string()
          .min(1)
          .max(100)
          .optional()
          .describe('Target profile ID; defaults to your profile'),
      },
    },
    ({ instructions, title, cwd, profile }) =>
      runAsync(() => tools.createChat(instructions, title, cwd, profile)),
  );
  server.registerTool(
    'send_to_chat',
    {
      description:
        'Send an instruction or follow-up to any chat across profiles. It is attributed to this chat and queued if that agent is busy.',
      inputSchema: {
        id: z.string().min(1).max(100),
        text: z.string().min(1).max(20000),
        config: ChatParamsSchema.optional().describe(
          'Optional model, mode, effort, autoCompact applied before this message; they stay until changed.',
        ),
      },
    },
    ({ id, text, config }) => runAsync(() => tools.sendToChat(id, text, config)),
  );
  server.registerTool(
    'list_models',
    {
      description:
        'List the models, reasoning efforts and permission modes a profile offers, so a client can pick values for configure_chat or send_to_chat. Defaults to your profile.',
      inputSchema: { profile: z.string().min(1).max(100).optional() },
    },
    ({ profile }) => runAsync(() => tools.listModels(profile)),
  );
  server.registerTool(
    'get_chat_config',
    {
      description: 'Read the current model, mode, effort and auto-compaction setting of a chat.',
      inputSchema: { id: z.string().min(1).max(100) },
    },
    ({ id }) => run(() => tools.getChatConfig(id)),
  );
  server.registerTool(
    'configure_chat',
    {
      description:
        'Change a chat\'s agent parameters: model, mode, effort (low|medium|high|xhigh|max), autoCompact ("off" or a context-token threshold 10000-10000000). null on model/effort/autoCompact restores the default. Omitted fields stay unchanged.',
      inputSchema: { id: z.string().min(1).max(100), ...ChatParamsSchema.shape },
    },
    ({ id, ...params }) => run(() => tools.configureChat(id, params)),
  );
  server.registerTool(
    'stop_chat',
    {
      description: 'Interrupt the active run in a different chat immediately. This sends the provider stop signal.',
      inputSchema: { id: z.string().min(1).max(100).describe('Chat ID from list_chats') },
    },
    ({ id }) => run(() => tools.stopChat(id)),
  );
  server.registerTool(
    'delete_chat',
    {
      description:
        'Immediately and permanently delete the specified chat and its stored history. No approval prompt is required. Cannot delete the calling chat.',
      inputSchema: { id: z.string().min(1).max(100).describe('Chat ID from list_chats') },
    },
    ({ id }) => runAsync(() => tools.deleteChat(id)),
  );
  server.registerTool(
    'archive_chat',
    {
      description:
        'Immediately archive or restore the specified chat. Set archived=true to archive it or false to restore it. No approval prompt is required. Cannot manage the calling chat.',
      inputSchema: {
        id: z.string().min(1).max(100).describe('Chat ID from list_chats'),
        archived: z.boolean(),
      },
    },
    ({ id, archived }) => runAsync(() => tools.archiveChat(id, archived)),
  );
  server.registerTool(
    'search_chats',
    {
      description:
        'Search chat titles, folders, and profiles across the deck. Set profile to limit the search.',
      inputSchema: {
        query: z.string().min(1).max(200),
        limit: z.number().int().min(1).max(100).optional(),
        profile: z.string().min(1).max(100).optional(),
        includeArchived: z.boolean().optional(),
      },
    },
    ({ query, limit, profile, includeArchived }) =>
      run(() => tools.searchChats(query, limit ?? 30, profile, includeArchived ?? false)),
  );
  server.registerTool(
    'list_chats',
    {
      description:
        'List chats across profiles, or filter by profile ID. Set includeArchived=true to include archived chats. Paginate with nextOffset.',
      inputSchema: {
        offset: z.number().int().nonnegative().optional(),
        limit: z.number().int().min(1).max(100).optional(),
        profile: z.string().min(1).max(100).optional().describe('Optional profile ID filter'),
        includeArchived: z.boolean().optional().describe('Include archived chats'),
      },
    },
    ({ offset, limit, profile, includeArchived }) =>
      run(() =>
        tools.listChats(
          offset ?? 0,
          limit ?? (compact ? 20 : 50),
          profile,
          includeArchived ?? false,
        ),
      ),
  );
  server.registerTool(
    'list_profiles',
    {
      description: 'List available profiles by ID and label. Never returns credentials.',
      inputSchema: {},
    },
    () => run(() => tools.listProfiles()),
  );
  server.registerTool(
    'profile_usage',
    {
      description:
        'Read cached usage for a profile, including its chat usage. Set refresh=true to refresh provider limits. Never returns credentials.',
      inputSchema: {
        profile: z
          .string()
          .min(1)
          .max(100)
          .optional()
          .describe('Profile ID; defaults to your profile'),
        refresh: z.boolean().optional(),
      },
    },
    ({ profile, refresh }) => runAsync(() => tools.profileUsage(profile, refresh ?? false)),
  );
  server.registerTool(
    'read_chat',
    {
      description:
        'Read text messages from another chat, including archived chats. First call returns the newest page. Continue with before from the result. Messages cap at 1500 chars by default.',
      inputSchema: {
        id: z.string().min(1).max(100),
        before: z.number().int().nonnegative().optional(),
        limit: z.number().int().min(1).max(20).optional(),
        maxChars: z.number().int().min(100).max(6000).optional(),
      },
    },
    ({ id, before, limit, maxChars }) =>
      runAsync(() => tools.readChat(id, before, limit ?? 5, maxChars ?? 1500)),
  );
}
