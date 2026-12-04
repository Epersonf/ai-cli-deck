import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { proxyHost } from '@deck/shared';
import fastifyWebsocket from '@fastify/websocket';
import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import { WebSocket, WebSocketServer } from 'ws';
import { previewProxyRoutes } from './previewProxy.js';

const cleanup: Array<() => Promise<void>> = [];
afterEach(async () => {
  for (const close of cleanup.splice(0)) await close();
});

describe('proxy socket', () => {
  it('relays what a proxied page sends and gets back, as a dev server reload channel does', async () => {
    const site = createServer();
    const echo = new WebSocketServer({ server: site });
    echo.on('connection', (socket) => socket.on('message', (data) => socket.send(`echo ${data}`)));
    await new Promise<void>((resolve) => site.listen(0, '127.0.0.1', resolve));
    cleanup.push(() => new Promise((resolve) => site.close(() => resolve())));
    const origin = `http://127.0.0.1:${(site.address() as AddressInfo).port}`;

    const app = Fastify();
    await app.register(fastifyWebsocket);
    await app.register(previewProxyRoutes);
    await app.listen({ host: '127.0.0.1', port: 0 });
    cleanup.push(() => app.close());
    const deck = (app.server.address() as AddressInfo).port;

    const client = new WebSocket(`ws://127.0.0.1:${deck}/hmr`, {
      headers: { host: `${proxyHost(origin)}:${deck}` },
    });
    const answer = await new Promise<string>((resolve, reject) => {
      client.on('open', () => client.send('hi'));
      client.on('message', (data) => resolve(String(data)));
      client.on('error', reject);
    });
    client.close();
    expect(answer).toBe('echo hi');
  });
});
