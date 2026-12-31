import type { SubscriptionView } from '@deck/shared';
import type { Subscription } from '../../domain/subscription/Subscription.js';

/** A subscription as it is listed: no header value and no query of the address, which may hold a token. */
export function subscriptionView({ id, event, chatId, action, owner, createdAt, lastDelivery }: Subscription): SubscriptionView {
  return {
    id,
    event,
    chatId,
    kind: action.kind,
    observerChatId: action.kind === 'chat' ? action.observerChatId : null,
    target: action.kind === 'url' ? `${new URL(action.url).origin}${new URL(action.url).pathname}` : action.kind === 'script' ? action.script : action.observerChatId,
    headerNames: action.kind === 'url' ? Object.keys(action.headers) : [],
    owner: owner.name,
    createdAt,
    lastDelivery,
  };
}
