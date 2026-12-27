import { SubscriptionFieldsSchema } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Container } from '../../container.js';
import { subscriptionActor } from '../../integration/subscriptionActor.js';
import { parseWith } from '../errors.js';

const Params = z.object({ id: z.string().min(1).max(128) });
const CLIENT = 'AI client';

/** Listing, adding and removing the listeners of chat events. */
export function subscriptionRoutes(app: FastifyInstance, c: Container): void {
  const subscriptions = c.subscriptions;
  if (!subscriptions) return;
  app.get('/api/subscriptions', (request) => ({ subscriptions: subscriptions.list(subscriptionActor(request, CLIENT)) }));
  app.post('/api/subscriptions', async (request, reply) => {
    const fields = parseWith(SubscriptionFieldsSchema, request.body);
    return reply.code(201).send(await subscriptions.add(subscriptionActor(request, fields.name ?? CLIENT), fields));
  });
  app.delete('/api/subscriptions/:id', async (request, reply) => {
    await subscriptions.remove(subscriptionActor(request, CLIENT), parseWith(Params, request.params).id);
    return reply.code(204).send();
  });
}
