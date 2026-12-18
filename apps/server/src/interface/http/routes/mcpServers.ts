import { McpServerSchema, type ActiveIntegration } from '@deck/shared';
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
  app.get('/api/profiles/:id/integrations', async (request): Promise<ActiveIntegration[]> => {
    const id = profile(request.params);
    const servers = await c.mcpServers.list(id);
    const skills = c.agentTools.skills();
    return [
      ...servers.map((server) => ({
        kind: 'mcp' as const,
        name: server.name,
        source: 'provider' as const,
        scope: id,
        state: 'unknown' as const,
        detail: `${server.type}: ${server.target}`,
        secrets: server.secrets,
      })),
      ...skills.map((skill) => ({
        kind: 'skill' as const,
        name: skill.name,
        source: 'deck' as const,
        scope: id,
        state: 'available' as const,
        detail: skill.description,
        secrets: [],
      })),
    ];
  });
  app.put('/api/profiles/:id/mcp', (request) =>
    c.mcpServers.put(profile(request.params), parseWith(McpServerSchema, request.body)),
  );
  app.delete('/api/profiles/:id/mcp/:name', (request) => {
    const { name } = parseWith(NameParams, request.params);
    return c.mcpServers.remove(profile(request.params), name);
  });
}
