import type { FastifyInstance, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { notFound } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { clientName } from '../clientName.js';
import { isClientRequest } from '../clientRequest.js';
import { parseWith } from '../errors.js';
import { agentOf } from './agentOf.js';

const Author = z.object({ author: z.string().min(1).max(40) });
const NameParams = z.object({ name: z.string().min(1).max(40) });
const MESSAGE_PATH = /^\/api\/chats\/[^/]+\/messages$/;

/** Remembers who uses the Deck with the token or a tag, and lets the owner see and remove them. */
export function seenClientRoutes(app: FastifyInstance, c: Container): void {
  app.addHook('preHandler', async (request) => see(request, c));
  app.get('/api/integrations/clients', () => ({ clients: c.seenClients?.list() ?? [] }));
  app.delete('/api/integrations/clients/:name', async (request, reply) => {
    const { name } = parseWith(NameParams, request.params);
    if (!(await c.seenClients?.forget(name))) throw notFound('Client');
    return reply.code(204).send();
  });
}

function see(request: FastifyRequest, c: Container): void {
  const grant = agentOf(request);
  if (grant) {
    if (c.seenClients && !c.agentPairing.grantOf(grant.node.id)) c.seenClients.see(grant.name, 'node');
    return;
  }
  // Without an agent grant, a request marked as a client's came with the Deck token.
  if (!isClientRequest(request)) return;
  const sends = request.method === 'POST' && MESSAGE_PATH.test(request.url.split('?')[0] ?? '');
  const author = sends ? Author.safeParse(request.body) : null;
  const name = author?.success ? author.data.author : clientName(request);
  if (name !== null) c.seenClients?.see(name, 'token');
}
