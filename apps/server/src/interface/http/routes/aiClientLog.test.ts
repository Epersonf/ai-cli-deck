import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { aiClientLogRoute } from './aiClientLog.js';

describe('AI client log route', () => {
  it('serves the helper terminal output', async () => {
    const server = Fastify();
    aiClientLogRoute(server, { read: async () => ({ command: '/opt/deck-tsnet', lines: ['boom'] }) });
    const response = await server.inject('/api/integrations/ai-client/log');
    expect(response.json()).toEqual({ command: '/opt/deck-tsnet', lines: ['boom'] });
    await server.close();
  });
});
