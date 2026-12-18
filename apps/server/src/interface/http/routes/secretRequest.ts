import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const Params = z.object({ id: z.string().min(1) });
const Answer = z.object({ requestId: z.string().min(1), secret: z.string().max(1000) });

/** Delivers a modal secret only to its waiting, session-scoped consumer. */
export function secretRequestRoutes(app: FastifyInstance, c: Container): void {
  app.post('/api/sessions/:id/secret-request', async (request, reply) => {
    const { id } = parseWith(Params, request.params);
    const { requestId, secret } = parseWith(Answer, request.body);
    if (!c.secretBroker.answer(id, requestId, secret === '' ? null : secret))
      return reply.code(404).send({ error: 'Secret request expired.' });
    return { accepted: true };
  });
}
