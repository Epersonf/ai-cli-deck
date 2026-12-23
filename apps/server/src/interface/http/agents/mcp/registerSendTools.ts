import { EffortSchema, PermissionModeSchema } from '@deck/shared';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { forbidden, notFound } from '../../../../domain/errors.js';
import { run, runAsync } from '../../../mcp/mcpResult.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { hasFullAccess } from './hasFullAccess.js';
import { audited } from './audited.js';
import { agentOrigin } from './agentOrigin.js';

const ID = z.string().min(1).max(128).describe('Chat ID, from list_chats');

/** Talking to any chat, whatever its permission mode, and stopping its run. Changing the permission mode needs full access. */
export function registerSendTools(server: McpServer, ctx: AgentMcpContext): void {
  const { deck } = ctx;
  server.registerTool('send_message', {
    description: 'Send a message to a chat; it is attributed to this agent and queued when the chat is busy. Optionally set the model and effort the chat runs with from now on.',
    inputSchema: {
      id: ID,
      text: z.string().min(1).max(20000).describe('The message or instruction to send'),
      model: z.string().min(1).max(200).optional().describe('Model ID from list_models, applied before this message and kept after it'),
      effort: EffortSchema.optional().describe('Reasoning effort (low, medium, high, xhigh or max), applied before this message and kept after it'),
      mode: PermissionModeSchema.optional().describe('Permission mode of the chat from now on; only an agent with full access may set it'),
    },
  }, audited(ctx, 'send_message', ({ id, text, model, effort, mode }) => runAsync(async () => {
    if (mode !== undefined && !hasFullAccess(ctx)) throw forbidden('Changing the permission mode of a chat needs full access');
    if (!deck.sessions.get(id)) throw notFound(`Chat ${id}`);
    if (model !== undefined || effort !== undefined || mode !== undefined) {
      deck.sessions.configure(id, { ...(model !== undefined && { model }), ...(effort !== undefined && { effort }), ...(mode !== undefined && { mode }) });
    }
    await deck.sessions.sendFromAgent(id, text, agentOrigin(ctx.grant));
    return { accepted: true, chatId: id };
  })));
  server.registerTool('stop_chat', {
    description: 'Interrupt the run in progress in a chat now, as the Stop button does.',
    inputSchema: { id: ID },
  }, audited(ctx, 'stop_chat', ({ id }) => run(() => {
    if (!deck.sessions.get(id)) throw notFound(`Chat ${id}`);
    deck.sessions.interrupt(id);
    return { id, stopped: true };
  })));
}
