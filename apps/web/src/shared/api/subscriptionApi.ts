import { OWNER_NAME, SubscriptionViewSchema, type SubscriptionFields } from '@deck/shared';
import { z } from 'zod';
import { request } from './client';

const ListSchema = z.object({ subscriptions: z.array(SubscriptionViewSchema) });

export const subscriptionApi = {
  list: () => request(ListSchema, 'GET', '/api/subscriptions'),
  add: (fields: SubscriptionFields) => request(SubscriptionViewSchema, 'POST', '/api/subscriptions', { ...fields, name: OWNER_NAME }),
  remove: (id: string) => request(z.unknown(), 'DELETE', `/api/subscriptions/${encodeURIComponent(id)}`),
};
