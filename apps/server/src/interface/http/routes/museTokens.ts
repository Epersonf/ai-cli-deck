import type { FastifyInstance } from 'fastify';
import type { Container } from '../../container.js';

/** Lets the signed-in person issue or revoke Muse's token; the token is returned only once. */
export function museTokenRoutes(app: FastifyInstance, c: Container): void {
  app.get('/api/integrations/muse', () => ({ enabled: c.museTokens.hash !== null }));
  app.post('/api/integrations/muse/token', async (_request, reply) => {
    const token = await c.museTokens.rotate();
    return reply.header('cache-control', 'no-store').code(201).send({ token });
  });
  app.delete('/api/integrations/muse/token', async (_request, reply) => {
    await c.museTokens.revoke();
    return reply.send({ revoked: true });
  });
}
