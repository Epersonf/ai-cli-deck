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

  app.get('/api/profiles/:id/mcp', (request) => {
    const id = profile(request.params);
    return c.mcpOAuth?.list(id) ?? c.mcpServers.list(id);
  });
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
    const id = profile(request.params);
    return c.mcpServers.remove(id, name).then(async (servers) => {
      await c.mcpOAuth?.remove(id, name);
      return c.mcpOAuth ? c.mcpOAuth.list(id) : servers;
    });
  });
  app.post('/api/profiles/:id/mcp/:name/login', async (request) => {
    const { name } = parseWith(NameParams, request.params);
    if (!c.mcpOAuth) throw new Error('MCP OAuth is unavailable');
    const id = profile(request.params);
    const host = request.headers.host;
    if (!host) throw new Error('MCP OAuth callback host is unavailable');
    const redirectUri = new URL(`/api/profiles/${encodeURIComponent(id)}/mcp/${encodeURIComponent(name)}/oauth/callback`, `${request.protocol}://${host}`).toString();
    return c.mcpOAuth.login(id, name, redirectUri);
  });
  app.get('/api/profiles/:id/mcp/:name/oauth/status', async (request) => {
    const { name } = parseWith(NameParams, request.params);
    const id = profile(request.params);
    if (!c.mcpOAuth) return { status: 'none' };
    return { status: await c.mcpOAuth.status(id, name) };
  });
  app.get('/api/profiles/:id/mcp/:name/oauth/callback', { logLevel: 'silent' }, async (request, reply) => {
    const { name } = parseWith(NameParams, request.params);
    const id = profile(request.params);
    const query = z.object({ code: z.string().min(1), state: z.string().min(1) }).safeParse(request.query);
    if (!query.success || !c.mcpOAuth) return reply.code(400).type('text/plain').send('OAuth authorization could not be completed.');
    await c.mcpOAuth.callback(id, name, query.data.code, query.data.state);
    return reply.type('text/html').send('<!doctype html><title>Login complete</title><p>Login complete. You can close this tab.</p>');
  });
}
