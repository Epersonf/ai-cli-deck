import { connect, createServer, type Server } from 'node:net';
import { afterEach, describe, expect, it } from 'vitest';
import { WebSocketServer } from 'ws';
import { dial } from './dial.js';

const closers: (() => void)[] = [];
afterEach(() => closers.splice(0).forEach((close) => close()));

const listen = (server: Server): Promise<number> =>
  new Promise((resolve) =>
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve(typeof address === 'object' && address ? address.port : 0);
    }),
  );

/** A SOCKS5 proxy that sends every request to `target`, the way tsnet would reach the other deck. */
async function proxyTo(target: number, asked: string[]): Promise<number> {
  const proxy = createServer((client) => {
    let stage = 0;
    let buffer = Buffer.alloc(0);
    client.on('error', () => undefined);
    client.on('data', (chunk: Buffer) => {
      if (stage === 3) return;
      buffer = Buffer.concat([buffer, chunk]);
      if (stage === 0 && buffer.length >= 3) {
        buffer = buffer.subarray(3);
        client.write(Buffer.from([5, 2]));
        stage = 1;
      }
      if (stage === 1 && buffer.length >= 2) {
        const need = 3 + buffer[1]! + buffer[2 + buffer[1]!]!;
        if (buffer.length < need) return;
        buffer = buffer.subarray(need);
        client.write(Buffer.from([1, 0]));
        stage = 2;
      }
      if (stage === 2 && buffer.length >= 5 && buffer.length >= 7 + buffer[4]!) {
        asked.push(`${buffer.subarray(5, 5 + buffer[4]!).toString()}:${buffer.readUInt16BE(5 + buffer[4]!)}`);
        stage = 3;
        const upstream = connect(target, '127.0.0.1', () => {
          client.write(Buffer.from([5, 0, 0, 1, 0, 0, 0, 0, 0, 0]));
          client.pipe(upstream);
          upstream.pipe(client);
        });
        upstream.on('error', () => client.destroy());
      }
    });
  });
  closers.push(() => proxy.close());
  return listen(proxy);
}

describe('dial', () => {
  it('reaches a tailnet address through the proxy, naming the host', async () => {
    const wss = new WebSocketServer({ host: '127.0.0.1', port: 0 });
    closers.push(() => wss.close());
    await new Promise((resolve) => wss.once('listening', resolve));
    const port = (wss.address() as { port: number }).port;
    let path = '';
    wss.on('connection', (_ws, request) => (path = request.url ?? ''));
    const asked: string[] = [];
    const proxyPort = await proxyTo(port, asked);
    const wire = await dial('far.tail1.ts.net:7850', '/pair', async () => ({ host: '127.0.0.1', port: proxyPort, user: 'tsnet', password: 'pw' }));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(asked).toEqual(['far.tail1.ts.net:7850']);
    expect(path).toBe('/pair');
    wire.close(1000);
  });

  it('explains when Tailscale is not connected', async () => {
    await expect(dial('far.tail1.ts.net:7850', '/pair', async () => null)).rejects.toThrow(/turn on Tailscale/);
    await expect(dial('far.tail1.ts.net:7850', '/pair')).rejects.toThrow(/turn on Tailscale/);
  });
});
