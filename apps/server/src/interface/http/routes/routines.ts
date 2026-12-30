import { OwnerTimeZoneSchema } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const Params = z.object({ id: z.string().min(1).max(128) });

/** Lists and controls scheduled messages in the Deck. */
export function routineRoutes(app: FastifyInstance, c: Container): void {
  const routines = c.routines;
  if (!routines) return;
  app.get('/api/routines', () => ({ routines: routines.list() }));
  app.delete('/api/routines/:id', async (request, reply) => {
    await routines.remove(parseWith(Params, request.params).id);
    return reply.code(204).send();
  });
  app.put('/api/routines/time-zone', async (request, reply) => {
    const { timeZone } = parseWith(OwnerTimeZoneSchema, request.body);
    await routines.rememberTimeZone(timeZone);
    return reply.code(204).send();
  });
  app.post('/api/routines/:id/run', async (request) => {
    const { id } = parseWith(Params, request.params);
    return { id, outcome: await routines.runNow(id) };
  });
}
