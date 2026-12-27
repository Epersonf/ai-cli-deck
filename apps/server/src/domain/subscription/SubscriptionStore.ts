import type { Subscription } from './Subscription.js';

export interface SubscriptionStore {
  list(): Subscription[];
  save(subscription: Subscription): Promise<void>;
  remove(id: string): Promise<void>;
}
