import { SetRemoteControlBodySchema } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const Params = z.object({ id: z.string().min(1) });

export function remoteControlRoutes(app: FastifyInstance, c: Container): void {
  app.put('/api/providers/:id/remote-control', async (request, reply) => {
    const { id } = parseWith(Params, request.params);
    const { enabled } = parseWith(SetRemoteControlBodySchema, request.body);
    await c.remoteControl.set(id, enabled);
    return reply.code(204).send();
  });
}
