import { EffortSchema, PermissionModeSchema } from '@deck/shared';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { forbidden, invalid, notFound } from '../../../../domain/errors.js';
import { run, runAsync } from '../../../mcp/mcpResult.js';
import { quoteEvent } from '../../../../application/quoteEvent.js';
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
      replyTo: z.string().min(1).max(200).optional().describe('ID of the message of this chat that this one answers (from get_chat)'),
    },
  }, audited(ctx, 'send_message', ({ id, text, model, effort, mode, replyTo }) => runAsync(async () => {
    if (mode !== undefined && !hasFullAccess(ctx)) throw forbidden('Changing the permission mode of a chat needs full access');
    if (deck.integration?.owns(id)) {
      if (model !== undefined || effort !== undefined || mode !== undefined) throw invalid('An integration chat has no agent to configure');
      const sender = { id: ctx.grant.node.id, name: ctx.grant.name, via: 'node' as const };
      const message = await deck.integration.post(id, sender, text, replyTo);
      return { accepted: true, chatId: id, author: sender.name, position: message.position };
    }
    if (!deck.sessions.get(id)) throw notFound(`Chat ${id}`);
    const sent = replyTo === undefined ? text : quoteEvent(await deck.sessions.snapshotEvents(id), replyTo, text);
    if (model !== undefined || effort !== undefined || mode !== undefined) {
      deck.sessions.configure(id, { ...(model !== undefined && { model }), ...(effort !== undefined && { effort }), ...(mode !== undefined && { mode }) });
    }
    await deck.sessions.sendFromAgent(id, sent, agentOrigin(ctx.grant));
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
