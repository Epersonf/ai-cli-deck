import { CHAT_META, EffortSchema, PermissionModeSchema } from '@deck/shared';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { covers } from '../../../../domain/agents/covers.js';
import { forbidden, notFound } from '../../../../domain/errors.js';
import { runAsync } from '../../../mcp/mcpResult.js';
import { folderAllowed } from '../folderAllowed.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { hasFullAccess } from './hasFullAccess.js';
import { audited } from './audited.js';
import { agentOrigin } from './agentOrigin.js';

/** Creating a chat: in the allowed folders and in the mode that asks the owner, unless the agent has full access (any folder, any mode). */
export function registerCreateTool(server: McpServer, ctx: AgentMcpContext): void {
  const { deck, grant } = ctx;
  server.registerTool('create_chat', {
    description: 'Create a chat for a profile in an allowed folder (any folder with full access). It runs in the mode that asks the owner before acting; only full access may pick another `mode`. Give `instructions` to start it at once (needs the send scope too).',
    inputSchema: {
      profile: z.string().min(1).max(100).describe('Profile ID from list_models'),
      cwd: z.string().min(1).max(4000).describe('Working folder of the chat; it must be inside the folders this deck allows unless you have full access'),
      mode: PermissionModeSchema.optional().describe('Permission mode of the new chat; only an agent with full access may set it'),
      model: z.string().min(1).max(200).optional().describe('Model ID from list_models; omitted: the profile default'),
      effort: EffortSchema.optional().describe('Reasoning effort (low, medium, high, xhigh or max); omitted: the profile default'),
      instructions: z.string().min(1).max(20000).optional().describe('First message to send to the new chat; needs the send scope'),
    },
  }, audited(ctx, 'create_chat', ({ profile, cwd, model, effort, mode, instructions }) => runAsync(async () => {
    const full = hasFullAccess(ctx);
    if (mode !== undefined && !full) throw forbidden('Choosing the permission mode of a chat needs full access');
    if (instructions !== undefined && !covers(grant.scopes, 'send')) throw forbidden('Starting a chat with instructions needs the send scope');
    if (!deck.providers.get(profile)) throw notFound(`Profile ${profile}`);
    const target = deck.resolveCwd(cwd);
    if (!full && !folderAllowed(ctx.folders(), target)) throw forbidden('Agents may only create chats in the allowed folders');
    const chat = await deck.sessions.create(
      { provider: profile, cwd: target, useWorktree: false, chatId: null, parentId: null },
      model ? { meta: { [CHAT_META.model]: model } } : {},
    );
    deck.sessions.configure(chat.id, { ...(full ? (mode !== undefined && { mode }) : { mode: 'default' as const }), ...(model !== undefined && { model }), ...(effort !== undefined && { effort }) });
    if (instructions !== undefined) await deck.sessions.sendFromAgent(chat.id, instructions, agentOrigin(grant));
    return { id: chat.id, profile, cwd: chat.cwd, status: chat.status };
  })));
}
