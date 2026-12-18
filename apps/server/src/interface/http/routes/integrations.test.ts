import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import type { AgentToolsService } from '../../../application/AgentToolsService.js';
import type { McpServers } from '../../../application/McpServers.js';
import { createHarness } from '../../../testing/harness.js';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { mcpServerRoutes } from './mcpServers.js';

describe('profile integrations route', () => {
  it('reports configured MCP as unknown, lists Deck skills and never returns secret values', async () => {
    const h = createHarness();
    const server = Fastify();
    const mcpServers = {
      list: async () => [
        {
          name: 'private',
          type: 'http',
          target: 'https://mcp.example',
          secrets: ['Authorization'],
        },
      ],
    } as unknown as McpServers;
    const agentTools = {
      skills: () => [{ name: 'graphify', description: 'Explore code graph.' }],
    } as unknown as AgentToolsService;
    const c = { providers: h.providers, mcpServers, agentTools } as unknown as Container;
    registerErrorHandler(server);
    mcpServerRoutes(server, c);
    await server.ready();
    const response = await server.inject('/api/profiles/claude/integrations');
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual([
      {
        kind: 'mcp',
        name: 'private',
        source: 'provider',
        scope: 'claude',
        state: 'unknown',
        detail: 'http: https://mcp.example',
        secrets: ['Authorization'],
      },
      {
        kind: 'skill',
        name: 'graphify',
        source: 'deck',
        scope: 'claude',
        state: 'available',
        detail: 'Explore code graph.',
        secrets: [],
      },
    ]);
    expect(response.body).not.toContain('secret-value');
    expect((await server.inject('/api/profiles/nope/integrations')).statusCode).toBe(404);
    await server.close();
  });
});
