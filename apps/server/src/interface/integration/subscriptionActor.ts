import type { FastifyRequest } from 'fastify';
import type { SubscriptionActor } from '../../domain/subscription/SubscriptionActor.js';
import { agentOf } from '../http/agents/agentOf.js';
import { integrationSender } from './integrationSender.js';

/** Who an HTTP request manages subscriptions as: the Deck token is full power, a paired agent has what it was granted. */
export function subscriptionActor(request: FastifyRequest, declared: string): SubscriptionActor {
  const grant = agentOf(request);
  return { ...integrationSender(request, declared), full: grant ? grant.scopes.includes('full') : true };
}
