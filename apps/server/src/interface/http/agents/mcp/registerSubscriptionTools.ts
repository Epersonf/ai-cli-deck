import { SubscriptionFieldsSchema } from '@deck/shared';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { Subscriptions } from '../../../../application/subscriptions/Subscriptions.js';
import { run, runAsync } from '../../../mcp/mcpResult.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { audited } from './audited.js';
import { hasFullAccess } from './hasFullAccess.js';

/** A paired agent listening to chat events: its own subscriptions only; scripts need full access. */
export function registerSubscriptionTools(server: McpServer, ctx: AgentMcpContext, subscriptions: Subscriptions): void {
  const actor = { id: ctx.grant.node.id, name: ctx.grant.name, via: 'node' as const, full: hasFullAccess(ctx) };
  const fields = SubscriptionFieldsSchema.shape;
  server.registerTool('subscribe_event', {
    description: 'Listen to a chat event: give either url (receives a POST) or script (runs on the Deck machine, full access only). See the subscription instructions.',
    inputSchema: {
      event: fields.event.describe('The chat event to listen to'),
      chatId: fields.chatId.describe('Only this chat; omitted: every chat'),
      url: fields.url.describe('Address that receives the event as a JSON POST'),
      headers: fields.headers.describe('Headers of that POST, such as Authorization'),
      script: fields.script.describe('Shell command to run, with the event in DECK_EVENT'),
    },
  }, audited(ctx, 'subscribe_event', (input) => runAsync(() => subscriptions.add(actor, input))));
  server.registerTool('list_subscriptions', {
    description: 'List your own event subscriptions, with the result of the last delivery of each.',
    inputSchema: {},
  }, audited(ctx, 'list_subscriptions', () => run(() => subscriptions.list(actor))));
  server.registerTool('unsubscribe_event', {
    description: 'Remove one of your own event subscriptions.',
    inputSchema: { id: z.string().min(1).max(128).describe('Subscription ID, from list_subscriptions') },
  }, audited(ctx, 'unsubscribe_event', ({ id }) => runAsync(async () => {
    await subscriptions.remove(actor, id);
    return { removed: id };
  })));
  server.registerTool('subscribe_chat', {
    description: 'Subscribe observerChatId to one event from subjectChatId. The observer receives an event message and queues it while answering.',
    inputSchema: {
      event: fields.event.describe('The event in the subject chat'),
      subjectChatId: z.string().min(1).max(200).describe('The chat whose event is observed'),
      observerChatId: z.string().min(1).max(200).describe('The chat that receives event messages'),
    },
  }, audited(ctx, 'subscribe_chat', ({ event, subjectChatId, observerChatId }) =>
    runAsync(() => subscriptions.add(actor, { event, chatId: subjectChatId, observerChatId }))));
  server.registerTool('list_chat_subscriptions', {
    description: 'List your chat observer subscriptions. Optionally limit the list to one observer chat.',
    inputSchema: { observerChatId: z.string().min(1).max(200).optional() },
  }, audited(ctx, 'list_chat_subscriptions', ({ observerChatId }) => run(() => subscriptions.list(actor).filter((item) =>
    item.kind === 'chat' && (observerChatId === undefined || item.observerChatId === observerChatId)))));
  server.registerTool('unsubscribe_chat', {
    description: 'Remove one of your chat observer subscriptions.',
    inputSchema: { id: z.string().min(1).max(128).describe('Subscription ID, from list_chat_subscriptions') },
  }, audited(ctx, 'unsubscribe_chat', ({ id }) => runAsync(async () => {
    const subscription = subscriptions.list(actor).find((item) => item.id === id && item.kind === 'chat');
    if (!subscription) return { removed: false };
    await subscriptions.remove(actor, id);
    return { removed: true, id };
  })));
}
