import { DesktopUpdateSchema } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const TargetBody = z.object({ target: z.string().regex(/^[a-f\d]{40,64}$/i) });

export function desktopUpdateRoutes(app: FastifyInstance, c: Container): void {
  app.get('/api/desktop-update', async () =>
    DesktopUpdateSchema.parse(
      (await c.desktopUpdate?.check()) ?? {
        enabled: false,
        available: false,
        canUpdate: false,
        commits: 0,
        current: null,
        target: null,
        reason: 'unsupported',
      },
    ),
  );
  app.post('/api/desktop-update/skip', async (request, reply) => {
    const { target } = parseWith(TargetBody, request.body);
    if (!c.desktopUpdate) return reply.code(404).send({ error: 'Desktop updates are unavailable' });
    await c.desktopUpdate.skip(target);
    return reply.code(204).send();
  });
  app.post('/api/desktop-update/apply', async (request, reply) => {
    const { target } = parseWith(TargetBody, request.body);
    if (!c.desktopUpdate) return reply.code(404).send({ error: 'Desktop updates are unavailable' });
    await c.desktopUpdate.apply(target);
    reply.raw.once('finish', () =>
      setTimeout(() => {
        const deadline = setTimeout(() => process.exit(0), 10_000);
        deadline.unref();
        void app.close().finally(() => process.exit(0));
      }, 1000),
    );
    return reply.code(202).send({ accepted: true });
  });
}
