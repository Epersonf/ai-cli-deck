import type { ChatEventName, IntegrationSender } from '@deck/shared';

export type SubscriptionAction =
  | { kind: 'url'; url: string; headers: Record<string, string>; allowLocal: boolean }
  | { kind: 'script'; script: string }
  | { kind: 'chat'; observerChatId: string };

/** One listener of one event, and who registered it. */
export interface Subscription {
  id: string;
  event: ChatEventName;
  chatId: string | null;
  action: SubscriptionAction;
  owner: IntegrationSender;
  createdAt: string;
  lastDelivery: { at: string; error: string | null } | null;
}
