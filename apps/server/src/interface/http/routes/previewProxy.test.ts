import { createServer, get as httpGet, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { proxyHost } from '@deck/shared';
import fastifyWebsocket from '@fastify/websocket';
import Fastify, { type FastifyInstance } from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import { previewProxyRoutes } from './previewProxy.js';

const cleanup: Array<() => Promise<void>> = [];
afterEach(async () => {
  for (const close of cleanup.splice(0)) await close();
});

async function site(): Promise<{ origin: string; server: Server }> {
  const server = createServer((request, response) => {
    if (request.url === '/go') {
      response.writeHead(302, { location: `http://127.0.0.1:${port(server)}/home` });
      return response.end();
    }
    response.writeHead(200, {
      'content-type': 'text/html',
      'x-frame-options': 'DENY',
      'content-security-policy': "frame-ancestors 'none'",
      'set-cookie': 'sid=1; Domain=127.0.0.1; Secure',
    });
    response.end(
      `<a href="http://127.0.0.1:${port(server)}/x">${request.method} ${request.url}</a>`,
    );
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  cleanup.push(() => new Promise((resolve) => server.close(() => resolve())));
  return { origin: `http://127.0.0.1:${port(server)}`, server };
}
const port = (server: Server): number => (server.address() as AddressInfo).port;

async function proxy(): Promise<FastifyInstance> {
  const app = Fastify();
  // The deck serves its own page at `/`, as an exact route.
  app.get('/', () => 'deck');
  await app.register(fastifyWebsocket);
  await app.register(previewProxyRoutes);
  cleanup.push(() => app.close());
  return app;
}

const get = (app: FastifyInstance, origin: string, url: string, remoteAddress = '127.0.0.1') =>
  app.inject({
    method: 'GET',
    url,
    headers: { host: `${proxyHost(origin)}:9000` },
    remoteAddress,
  });

describe('preview proxy', () => {
  it('serves a page without what forbids framing, its addresses pointed at the proxy', async () => {
    const { origin } = await site();
    const response = await get(await proxy(), origin, '/page?q=1');
    expect(response.statusCode).toBe(200);
    expect(response.headers['x-frame-options']).toBeUndefined();
    expect(response.headers['content-security-policy']).toBeUndefined();
    expect(response.body).toContain(`href="http://${proxyHost(origin)}:9000/x"`);
    expect(response.body).toContain('GET /page?q=1');
    expect(response.headers['set-cookie']).toEqual(['sid=1; SameSite=None; Secure']);
  });

  it('answers on the root path too, where the deck has a page of its own', async () => {
    const { origin } = await site();
    const response = await get(await proxy(), origin, '/');
    expect(response.body).toContain('GET /');
  });

  it('keeps redirects inside the proxy', async () => {
    const { origin } = await site();
    const response = await get(await proxy(), origin, '/go');
    expect(response.statusCode).toBe(302);
    expect(response.headers['location']).toBe(`http://${proxyHost(origin)}:9000/home`);
  });

  it('refuses a client that is not on this machine', async () => {
    const { origin } = await site();
    expect((await get(await proxy(), origin, '/', '192.168.1.5')).statusCode).toBe(403);
  });

  it('is not an open door to the deck itself', async () => {
    const app = await proxy();
    await app.listen({ host: '127.0.0.1', port: 0 });
    const deck = (app.server.address() as AddressInfo).port;
    const host = `${proxyHost(`http://localhost:${deck}`)}:${deck}`;
    const status = await new Promise<number | undefined>((resolve) => {
      httpGet({ host: '127.0.0.1', port: deck, path: '/api/x', headers: { host } }, (response) =>
        resolve(response.statusCode),
      );
    });
    expect(status).toBe(403);
  });

  it('leaves hosts that are not proxy hosts to the deck', async () => {
    const response = await (
      await proxy()
    ).inject({ method: 'GET', url: '/', headers: { host: 'localhost:9000' } });
    expect(response.body).toBe('deck');
  });

  it('passes the method and body of a form on', async () => {
    const { origin } = await site();
    const response = await (
      await proxy()
    ).inject({
      method: 'POST',
      url: '/submit',
      payload: 'a=1',
      headers: {
        host: `${proxyHost(origin)}:9000`,
        'content-type': 'application/x-www-form-urlencoded',
      },
    });
    expect(response.body).toContain('POST /submit');
  });
});
