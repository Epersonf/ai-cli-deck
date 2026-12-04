import { proxyTarget } from '@deck/shared';
import type { FastifyRequest } from 'fastify';
import { WebSocket } from 'ws';
import { isLocalClient } from '../guards.js';

const CLOSE_REFUSED = 4403;

/** A WebSocket the proxied page opens (a dev server's reload channel, say): relayed to the site as it is. */
export function proxySocket(socket: WebSocket, request: FastifyRequest): void {
  const target = proxyTarget(request.headers.host);
  if (target === null || !isLocalClient(request)) return socket.close(CLOSE_REFUSED, 'refused');
  const protocols = String(request.headers['sec-websocket-protocol'] ?? '')
    .split(',')
    .map((name) => name.trim())
    .filter((name) => name !== '');
  const upstream = new WebSocket(`${target.replace(/^http/, 'ws')}${request.url}`, protocols, {
    headers: {
      origin: target,
      ...(request.headers.cookie ? { cookie: request.headers.cookie } : {}),
    },
  });
  const queue: Array<{ data: Buffer; binary: boolean }> = [];
  socket.on('message', (data: Buffer, binary: boolean) => {
    if (upstream.readyState === WebSocket.OPEN) upstream.send(data, { binary });
    else queue.push({ data, binary });
  });
  upstream.on('open', () => {
    for (const { data, binary } of queue.splice(0)) upstream.send(data, { binary });
  });
  upstream.on('message', (data: Buffer, binary: boolean) => socket.send(data, { binary }));
  upstream.on('close', () => socket.close());
  upstream.on('error', () => socket.close());
  socket.on('close', () => upstream.close());
  socket.on('error', () => upstream.close());
}
