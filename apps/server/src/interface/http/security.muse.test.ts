import Fastify from 'fastify';
import { createHash } from 'node:crypto';
import { afterEach, describe, expect, it } from 'vitest';
import { registerErrorHandler } from './errors.js';
import { registerSecurity } from './security.js';

const token = 'b'.repeat(64);
const hash = createHash('sha256').update(token).digest('hex');
const apps: ReturnType<typeof Fastify>[] = [];

async function app(allowedHosts: readonly string[] = []) {
  const server = Fastify();
  apps.push(server);
  registerErrorHandler(server);
  registerSecurity(server, {
    bindHost: '127.0.0.1',
    allowedOrigins: [],
    allowedHosts,
    museApiTokenHash: () => hash,
    isValidToken: (provided) => provided === 'deck-token',
  });
  server.get('/api/chats', () => ({ ok: true }));
  server.get('/api/sessions', () => []);
  server.post('/api/chats/open', () => ({ opened: true }));
  server.get('/api/chats/fail', () => { throw new Error('private detail'); });
  await server.ready();
  return server;
}

afterEach(async () => {
  await Promise.all(apps.splice(0).map((server) => server.close()));
});

describe('Muse API security', () => {
  it('accepts scoped requests, rejects other routes, and hides error details', async () => {
    const server = await app();
    const headers = { authorization: `Bearer ${token}` };
    expect((await server.inject({ url: '/api/chats', headers })).statusCode).toBe(200);
    expect((await server.inject({ url: '/api/sessions', headers })).statusCode).toBe(200);
    expect((await server.inject({ method: 'POST', url: '/api/chats/open', headers })).statusCode).toBe(403);
    const failed = await server.inject({ url: '/api/chats/fail', headers });
    expect(failed.statusCode).toBe(500);
    expect(failed.json()).toEqual({ error: 'Request failed' });
  });

  it('rejects invalid bearer tokens', async () => {
    const server = await app();
    expect((await server.inject({ url: '/api/chats', headers: { authorization: 'Bearer wrong' } })).statusCode).toBe(401);
  });

  it('allows only an explicitly configured MagicDNS host on a loopback bind', async () => {
    const server = await app(['phone.example-tailnet.ts.net']);
    const headers = { 'x-deck-token': 'deck-token', host: 'phone.example-tailnet.ts.net' };
    expect((await server.inject({ url: '/api/chats', headers })).statusCode).toBe(200);
    expect((await server.inject({ url: '/api/chats', headers: { ...headers, host: 'other.example-tailnet.ts.net' } })).statusCode).toBe(403);
    expect((await server.inject({ method: 'POST', url: '/api/chats/open', headers })).statusCode).toBe(403);
  });

  it('keeps the Deck token unrestricted on localhost', async () => {
    const server = await app();
    const response = await server.inject({ method: 'POST', url: '/api/chats/open', headers: { 'x-deck-token': 'deck-token' } });
    expect(response.statusCode).toBe(200);
  });
});
