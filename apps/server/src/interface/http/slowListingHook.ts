import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { ListingTimer, ListingWatch } from '../../application/crash/ListingWatch.js';

const LISTING_ROUTES: ReadonlySet<string> = new Set(['/api/sessions/:id/tree', '/api/chats/:id/tree', '/api/files']);

/** Times the file listing routes; a client that leaves while one is still loading is recorded as aborted. */
export function slowListingHook(app: FastifyInstance, watch: ListingWatch): void {
  const timers = new WeakMap<FastifyRequest, ListingTimer>();
  app.addHook('onRequest', async (request) => {
    const route = request.routeOptions.url;
    if (request.method === 'GET' && route && LISTING_ROUTES.has(route)) timers.set(request, watch.start(route));
  });
  app.addHook('onResponse', async (request, reply) => timers.get(request)?.done(`status=${reply.statusCode}`));
  app.addHook('onRequestAbort', async (request) => timers.get(request)?.done('aborted'));
}
