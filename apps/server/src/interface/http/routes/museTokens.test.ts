import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import type { Container } from '../../container.js';
import { museTokenRoutes } from './museTokens.js';

const apps: ReturnType<typeof Fastify>[] = [];

async function app() {
  let hash: string | null = null;
  const server = Fastify();
  apps.push(server);
  museTokenRoutes(server, {
    museTokens: {
      get hash() { return hash; },
      rotate: async () => { hash = 'a'.repeat(64); return 'token-once'; },
      revoke: async () => { hash = null; },
    },
  } as unknown as Container);
  await server.ready();
  return server;
}

afterEach(async () => {
  await Promise.all(apps.splice(0).map((server) => server.close()));
});

describe('Muse token routes', () => {
  it('issues a token once, reports enabled state, and revokes access', async () => {
    const server = await app();
    expect((await server.inject('/api/integrations/muse')).json()).toEqual({ enabled: false });
    const issued = await server.inject({ method: 'POST', url: '/api/integrations/muse/token' });
    expect(issued.statusCode).toBe(201);
    expect(issued.headers['cache-control']).toBe('no-store');
    expect(issued.json()).toEqual({ token: 'token-once' });
    expect((await server.inject('/api/integrations/muse')).json()).toEqual({ enabled: true });
    const revoked = await server.inject({ method: 'DELETE', url: '/api/integrations/muse/token' });
    expect(revoked.statusCode).toBe(200);
    expect(revoked.json()).toEqual({ revoked: true });
  });
});
