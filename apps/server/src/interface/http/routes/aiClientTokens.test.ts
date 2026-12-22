import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import type { Container } from '../../container.js';
import { aiClientTokenRoutes } from './aiClientTokens.js';

const apps: ReturnType<typeof Fastify>[] = [];

async function app() {
  let enabled = false;
  const server = Fastify();
  apps.push(server);
  aiClientTokenRoutes(server, {
    tailnet: {
      read: async () => enabled
        ? { state: 'ready', url: 'https://deck.tailnet.ts.net', loginUrl: null }
        : { state: 'disabled', url: null, loginUrl: null },
      enable: async () => { enabled = true; return { state: 'ready', url: 'https://deck.tailnet.ts.net', loginUrl: null }; },
      switchAccount: async () => ({ state: 'needs-approval', url: null, loginUrl: 'https://login.tailscale.com/a/abc', cause: null }),
      reconnect: async () => ({ state: 'starting', url: null, loginUrl: null, cause: 'manual reconnect requested' }),
      disable: async () => { enabled = false; return { state: 'disabled', url: null, loginUrl: null }; },
    },
  } as unknown as Container);
  await server.ready();
  return server;
}

afterEach(async () => {
  await Promise.all(apps.splice(0).map((server) => server.close()));
});

describe('AI client token routes', () => {
  it('discovers the private URL and toggles the tailnet link', async () => {
    const server = await app();
    expect((await server.inject('/api/integrations/ai-client')).json()).toEqual({
      enabled: false, state: 'disabled', url: null, loginUrl: null,
    });
    const link = await server.inject({ method: 'POST', url: '/api/integrations/ai-client/link' });
    expect(link.json()).toEqual({ state: 'ready', url: 'https://deck.tailnet.ts.net', loginUrl: null });
    const disabled = await server.inject({ method: 'DELETE', url: '/api/integrations/ai-client/link' });
    expect(disabled.statusCode).toBe(200);
    expect(disabled.json()).toMatchObject({ state: 'disabled' });
  }, 15_000);

  it('exposes a manual reconnect action for an unavailable tailnet helper', async () => {
    const server = await app();
    const result = await server.inject({ method: 'POST', url: '/api/integrations/ai-client/reconnect' });
    expect(result.statusCode).toBe(200);
    expect(result.json()).toMatchObject({ state: 'starting', cause: 'manual reconnect requested' });
  });

  it('switches the Tailscale account by starting a fresh login', async () => {
    const server = await app();
    const result = await server.inject({ method: 'POST', url: '/api/integrations/ai-client/switch-account' });
    expect(result.json()).toMatchObject({ state: 'needs-approval', loginUrl: expect.stringContaining('login.tailscale.com') });
  });
});
