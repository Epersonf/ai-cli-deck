import { McpServerSchema } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { notFound } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const Params = z.object({ id: z.string().min(1) });
const NameParams = Params.extend({ name: z.string().min(1) });

/** The custom MCP servers of a profile: list, add or replace, remove. Secrets are never sent back. */
export function mcpServerRoutes(app: FastifyInstance, c: Container): void {
  const profile = (params: unknown): string => {
    const { id } = parseWith(Params, params);
    if (!c.providers.get(id)) throw notFound(`Profile ${id}`);
    return id;
  };

  app.get('/api/profiles/:id/mcp', (request) => c.mcpServers.list(profile(request.params)));
  app.put('/api/profiles/:id/mcp', (request) =>
    c.mcpServers.put(profile(request.params), parseWith(McpServerSchema, request.body)),
  );
  app.delete('/api/profiles/:id/mcp/:name', (request) => {
    const { name } = parseWith(NameParams, request.params);
    return c.mcpServers.remove(profile(request.params), name);
  });
}
