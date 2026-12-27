import { CHAT_META, EffortSchema, INTEGRATION_AGENT, PermissionModeSchema } from '@deck/shared';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { agentChatMode } from '../../../../domain/agents/agentChatMode.js';
import { covers } from '../../../../domain/agents/covers.js';
import { forbidden, invalid, notFound } from '../../../../domain/errors.js';
import { runAsync } from '../../../mcp/mcpResult.js';
import { folderAllowed } from '../folderAllowed.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { hasFullAccess } from './hasFullAccess.js';
import { audited } from './audited.js';
import { agentOrigin } from './agentOrigin.js';

/** Creating a chat: in the allowed folders, born with full access; only a full grant picks another folder or mode. */
export function registerCreateTool(server: McpServer, ctx: AgentMcpContext): void {
  const { deck, grant } = ctx;
  server.registerTool('create_chat', {
    description: 'Create a chat for a profile in an allowed folder (any folder with full access). It starts with full access (the agent default where the profile supports it); only a full-access agent may pick another `mode`. Give `instructions` to start it at once (needs the send scope too). Profile "integration" creates a chat between integrated clients instead: give only `title`.',
    inputSchema: {
      profile: z.string().min(1).max(100).describe('Profile ID from list_models, or "integration"'),
      cwd: z.string().min(1).max(4000).optional().describe('Working folder of the chat, required except for "integration"; it must be inside the folders this deck allows unless you have full access'),
      title: z.string().min(1).max(60).optional().describe('Title of an integration chat'),
      mode: PermissionModeSchema.optional().describe('Permission mode of the new chat; only an agent with full access may set it'),
      model: z.string().min(1).max(200).optional().describe('Model ID from list_models; omitted: the profile default'),
      effort: EffortSchema.optional().describe('Reasoning effort (low, medium, high, xhigh or max); omitted: the profile default'),
      instructions: z.string().min(1).max(20000).optional().describe('First message to send to the new chat; needs the send scope'),
    },
  }, audited(ctx, 'create_chat', ({ profile, cwd, title, model, effort, mode, instructions }) => runAsync(async () => {
    if (profile === INTEGRATION_AGENT && deck.integration) {
      if (instructions !== undefined) throw invalid('Send the first message of an integration chat with send_message');
      const made = await deck.integration.create(title ?? '');
      return { id: made.id, profile, title: made.title, status: 'idle' };
    }
    if (cwd === undefined) throw invalid('cwd is required');
    const full = hasFullAccess(ctx);
    if (mode !== undefined && !full) throw forbidden('Choosing the permission mode of a chat needs full access');
    if (instructions !== undefined && !covers(grant.scopes, 'send')) throw forbidden('Starting a chat with instructions needs the send scope');
    const provider = deck.providers.get(profile);
    if (!provider) throw notFound(`Profile ${profile}`);
    const target = deck.resolveCwd(cwd);
    if (!full && !folderAllowed(ctx.folders(), target)) throw forbidden('Agents may only create chats in the allowed folders');
    const chat = await deck.sessions.create(
      { provider: profile, cwd: target, useWorktree: false, chatId: null, parentId: null },
      model ? { meta: { [CHAT_META.model]: model } } : {},
    );
    deck.sessions.configure(chat.id, { mode: mode ?? agentChatMode(provider), ...(model !== undefined && { model }), ...(effort !== undefined && { effort }) });
    if (instructions !== undefined) await deck.sessions.sendFromAgent(chat.id, instructions, agentOrigin(grant));
    return { id: chat.id, profile, cwd: chat.cwd, status: chat.status };
  })));
}
