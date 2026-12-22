import type { FastifyInstance } from 'fastify';
import type { Container } from '../../container.js';

/** Lets the signed-in person configure access for a generic AI client. */
export function aiClientTokenRoutes(app: FastifyInstance, c: Container): void {
  app.get('/api/integrations/ai-client', async () => {
    const link = await c.tailnet.read();
    return { enabled: link.state !== 'disabled' && link.state !== 'unavailable', ...link };
  });
  app.post('/api/integrations/ai-client/link', async (_request, reply) => {
    try {
      return await c.tailnet.enable();
    } catch {
      return reply.code(503).send(await c.tailnet.read());
    }
  });
  app.post('/api/integrations/ai-client/reconnect', async (_request, reply) => {
    try {
      return await c.tailnet.reconnect();
    } catch {
      return reply.code(503).send(await c.tailnet.read());
    }
  });
  app.post('/api/integrations/ai-client/switch-account', async (_request, reply) => {
    try {
      return await c.tailnet.switchAccount();
    } catch {
      return reply.code(503).send(await c.tailnet.read());
    }
  });
  app.delete('/api/integrations/ai-client/link', async (_request, reply) => {
    try {
      return await c.tailnet.disable();
    } catch {
      return reply.code(503).send(await c.tailnet.read());
    }
  });
}
