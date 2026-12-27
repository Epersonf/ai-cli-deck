import type { IntegrationSender } from '@deck/shared';

/** Who manages subscriptions; `full` may run scripts and call internal addresses. */
export interface SubscriptionActor extends IntegrationSender {
  full: boolean;
}
