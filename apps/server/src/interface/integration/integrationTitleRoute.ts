import { INTEGRATION_LIMITS } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { notFound } from '../../domain/errors.js';
import type { Container } from '../container.js';
import { parseWith } from '../http/errors.js';

const Params = z.object({ id: z.string().min(1).max(128) });
const Body = z.object({ title: z.string().trim().min(1).max(INTEGRATION_LIMITS.title) });

/** Renames an integration chat (an agent's chat is renamed through its session). */
export function integrationTitleRoute(app: FastifyInstance, c: Container): void {
  app.patch('/api/chats/:id/title', async (request) => {
    const { id } = parseWith(Params, request.params);
    const { title } = parseWith(Body, request.body);
    if (!c.integration?.owns(id)) throw notFound(`Integration chat ${id}`);
    const chat = await c.integration.rename(id, title);
    return { id, title: chat.title };
  });
}
