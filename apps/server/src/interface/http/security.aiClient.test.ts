import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import { registerErrorHandler } from './errors.js';
import { registerSecurity } from './security.js';

const apps: ReturnType<typeof Fastify>[] = [];

async function app(allowedHosts: readonly string[] | (() => readonly string[]) = [], integrationToken = true, authDisabled = false) {
  const server = Fastify();
  apps.push(server);
  registerErrorHandler(server);
  registerSecurity(server, {
    bindHost: '127.0.0.1',
    allowedOrigins: [],
    allowedHosts,
    isValidToken: (provided) => authDisabled || provided === 'deck-token',
    isValidIntegrationToken: (provided) => integrationToken && provided === 'deck-token',
  });
  server.get('/api/chats', () => ({ ok: true }));
  server.get('/api/chats/titles', () => ({}));
  server.get('/api/sessions', () => []);
  server.get('/api/phone/audit', () => ({ entries: [] }));
  server.post('/api/phone/update-request', () => ({ requested: true }));
  server.post('/api/sessions/session-one/interrupt', () => ({ id: 'session-one', stopped: true }));
  server.get('/api/external/version', () => ({ ok: true }));
  server.get('/api/resources/performance', () => ({ ok: true }));
  server.put('/api/resources/performance', () => ({ ok: true }));
  server.get('/api/resources/performance/audit', () => ({ entries: [] }));
  server.get('/api/chats/chat-one/resources', () => ({ ok: true }));
  server.put('/api/chats/chat-one/resources', () => ({ ok: true }));
  server.post('/api/chats/open', () => ({ opened: true }));
  server.get('/api/chats/fail', () => { throw new Error('private detail'); });
  server.get('/api/profiles', () => []);
  server.get('/api/profiles/profile-one/mcp/epi/oauth/callback', () => ({ completed: true }));
  server.post('/api/pairing/tags', () => ({ approved: true }));
  server.put('/api/settings', () => ({ saved: true }));
  await server.ready();
  return server;
}

afterEach(async () => {
  await Promise.all(apps.splice(0).map((server) => server.close()));
});

describe('AI client API security', () => {
  it('accepts scoped Deck-token requests, rejects other routes, and hides error details', async () => {
    const server = await app();
    const headers = { 'x-deck-token': 'deck-token', host: 'phone.example-tailnet.ts.net' };
    const allowed = await app(['phone.example-tailnet.ts.net']);
    const scopedHeaders = { 'x-deck-token': 'deck-token', host: 'phone.example-tailnet.ts.net' };
    expect((await allowed.inject({ url: '/api/chats', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ url: '/api/chats', headers: { ...scopedHeaders, origin: 'https://phone.example-tailnet.ts.net' } })).statusCode).toBe(200);
    expect((await allowed.inject({ url: '/api/chats/titles', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ url: '/api/profiles', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ method: 'POST', url: '/api/pairing/tags', headers: scopedHeaders, payload: {} })).statusCode).toBe(200);
    expect((await allowed.inject({ method: 'PUT', url: '/api/settings', headers: scopedHeaders, payload: {} })).statusCode).toBe(200);
    expect((await allowed.inject({ url: '/api/sessions', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ url: '/api/phone/audit', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ url: '/api/phone/audit', headers: { host: 'phone.example-tailnet.ts.net' } })).statusCode).toBe(401);
    expect((await allowed.inject({ method: 'POST', url: '/api/phone/update-request', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ method: 'POST', url: '/api/sessions/session-one/interrupt', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ method: 'POST', url: '/api/sessions/session-one/interrupt', headers: { ...scopedHeaders, 'x-deck-token': 'wrong' } })).statusCode).toBe(401);
    expect((await allowed.inject({ url: '/api/external/version', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ url: '/api/resources/performance', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ method: 'PUT', url: '/api/resources/performance', headers: scopedHeaders, payload: {} })).statusCode).toBe(200);
    expect((await allowed.inject({ url: '/api/resources/performance/audit', headers: scopedHeaders })).statusCode).toBe(200);
    expect((await allowed.inject({ method: 'PUT', url: '/api/chats/chat-one/resources', headers: scopedHeaders, payload: {} })).statusCode).toBe(200);
    expect((await allowed.inject({ method: 'PUT', url: '/api/chats/chat-one/resources', headers: { ...scopedHeaders, 'x-deck-token': 'wrong' }, payload: {} })).statusCode).toBe(401);
    expect((await allowed.inject({ url: '/api/resources/performance', headers: { host: 'phone.example-tailnet.ts.net' } })).statusCode).toBe(401);
    expect((await allowed.inject({ url: '/api/resources/performance', headers: { ...scopedHeaders, host: 'other.example-tailnet.ts.net' } })).statusCode).toBe(403);
    expect((await allowed.inject({ method: 'POST', url: '/api/chats/open', headers: scopedHeaders })).statusCode).toBe(200);
    const failed = await allowed.inject({ url: '/api/chats/fail', headers: scopedHeaders });
    expect(failed.statusCode).toBe(500);
    expect(failed.json()).toEqual({ error: 'Request failed' });
    expect((await server.inject({ url: '/api/chats', headers })).statusCode).toBe(403);
  }, 15000);

  it('rejects missing or invalid Deck tokens on MagicDNS', async () => {
    const server = await app(['phone.example-tailnet.ts.net']);
    const headers = { host: 'phone.example-tailnet.ts.net' };
    expect((await server.inject({ url: '/', headers })).statusCode).toBe(401);
    expect((await server.inject({ url: '/api/chats', headers })).statusCode).toBe(401);
    expect((await server.inject({ url: '/api/chats', headers: { ...headers, 'x-deck-token': 'wrong' } })).statusCode).toBe(401);
  });

  it('requires an existing Deck token even when normal auth is disabled', async () => {
    const server = await app(['phone.example-tailnet.ts.net'], false, true);
    const response = await server.inject({
      url: '/api/chats',
      headers: { host: 'phone.example-tailnet.ts.net', 'x-deck-token': 'arbitrary' },
    });
    expect(response.statusCode).toBe(401);
  });

  it('allows only an explicitly configured MagicDNS host on a loopback bind', async () => {
    const server = await app(['phone.example-tailnet.ts.net']);
    const headers = { 'x-deck-token': 'deck-token', host: 'phone.example-tailnet.ts.net' };
    expect((await server.inject({ url: '/api/chats', headers })).statusCode).toBe(200);
    expect((await server.inject({ url: '/api/chats', headers: { ...headers, host: 'other.example-tailnet.ts.net' } })).statusCode).toBe(403);
    expect((await server.inject({ method: 'POST', url: '/api/chats/open', headers })).statusCode).toBe(200);
  });

  it('reads a dynamic MagicDNS allowlist on every request', async () => {
    let current = ['phone.example-tailnet.ts.net'];
    const server = await app(() => current);
    const headers = { 'x-deck-token': 'deck-token', host: current[0] };
    expect((await server.inject({ url: '/api/chats', headers })).statusCode).toBe(200);
    current = [];
    expect((await server.inject({ url: '/api/chats', headers })).statusCode).toBe(403);
  });

  it('keeps agent endpoints loopback-only through a MagicDNS host', async () => {
    const server = await app(['phone.example-tailnet.ts.net']);
    const headers = { 'x-deck-token': 'deck-token', host: 'phone.example-tailnet.ts.net' };
    expect((await server.inject({ url: '/mcp', headers })).statusCode).toBe(403);
    expect((await server.inject({ url: '/agent', headers })).statusCode).toBe(403);
  });

  it('keeps the Deck token unrestricted on localhost', async () => {
    const server = await app();
    const response = await server.inject({ method: 'POST', url: '/api/chats/open', headers: { 'x-deck-token': 'deck-token' } });
    expect(response.statusCode).toBe(200);
  });

  it('allows only the PKCE-validated OAuth callback without a Deck token', async () => {
    const server = await app();
    expect((await server.inject({
      url: '/api/profiles/profile-one/mcp/epi/oauth/callback?code=opaque&state=bound',
    })).statusCode).toBe(200);
    expect((await server.inject({
      url: '/api/profiles/profile-one/mcp/epi/oauth/status',
    })).statusCode).toBe(401);
  });
});
