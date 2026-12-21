import { createServer, type Server, type Socket } from 'node:net';
import { afterEach, describe, expect, it } from 'vitest';
import { socks5Connect, type SocksProxy } from './socks5.js';

const servers: Server[] = [];
afterEach(() => servers.splice(0).forEach((server) => server.close()));

/** A minimal SOCKS5 server: user/password auth, then tunnels to `onTarget` instead of the network. */
function fakeProxy(
  expected: { user: string; password: string },
  onTarget: (socket: Socket, host: string, port: number) => void,
  refuse?: number,
): Promise<SocksProxy> {
  const server = createServer((socket) => {
    let stage = 0;
    let buffer = Buffer.alloc(0);
    socket.on('data', (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk]);
      if (stage === 0 && buffer.length >= 3) {
        buffer = buffer.subarray(3);
        socket.write(Buffer.from([5, 2]));
        stage = 1;
      }
      if (stage === 1 && buffer.length >= 2) {
        const ulen = buffer[1]!;
        if (buffer.length < 2 + ulen + 1) return;
        const plen = buffer[2 + ulen]!;
        if (buffer.length < 3 + ulen + plen) return;
        const user = buffer.subarray(2, 2 + ulen).toString();
        const password = buffer.subarray(3 + ulen, 3 + ulen + plen).toString();
        buffer = buffer.subarray(3 + ulen + plen);
        const ok = user === expected.user && password === expected.password;
        socket.write(Buffer.from([1, ok ? 0 : 1]));
        if (!ok) return socket.end();
        stage = 2;
      }
      if (stage === 2 && buffer.length >= 5) {
        const hlen = buffer[4]!;
        if (buffer.length < 5 + hlen + 2) return;
        const host = buffer.subarray(5, 5 + hlen).toString();
        const port = buffer.readUInt16BE(5 + hlen);
        buffer = buffer.subarray(5 + hlen + 2);
        stage = 3;
        socket.removeAllListeners('data');
        socket.write(Buffer.from([5, refuse ?? 0, 0, 1, 0, 0, 0, 0, 0, 0]));
        if (refuse) return socket.end();
        onTarget(socket, host, port);
      }
    });
    socket.on('error', () => undefined);
  });
  servers.push(server);
  return new Promise((resolve) =>
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ host: '127.0.0.1', port: typeof address === 'object' && address ? address.port : 0, ...expected });
    }),
  );
}

describe('socks5Connect', () => {
  it('signs in, asks for the host by name and then carries bytes both ways', async () => {
    let asked = '';
    const proxy = await fakeProxy({ user: 'tsnet', password: 'pw' }, (socket, host, port) => {
      asked = `${host}:${port}`;
      socket.on('data', (chunk: Buffer) => socket.write(Buffer.concat([Buffer.from('echo:'), chunk])));
    });
    const socket = await socks5Connect(proxy, 'deck.tail1.ts.net', 7850);
    const got = new Promise<string>((resolve) => socket.once('data', (chunk) => resolve(chunk.toString())));
    socket.write('hi');
    expect(await got).toBe('echo:hi');
    expect(asked).toBe('deck.tail1.ts.net:7850');
    socket.destroy();
  });

  it('does not lose bytes the target sends right after the reply', async () => {
    const proxy = await fakeProxy({ user: 'tsnet', password: 'pw' }, (socket) => socket.write('first'));
    const socket = await socks5Connect(proxy, 'x.ts.net', 1);
    const got = await new Promise<string>((resolve) => socket.once('data', (c) => resolve(c.toString())));
    expect(got).toBe('first');
    socket.destroy();
  });

  it('fails when the proxy refuses the password', async () => {
    const proxy = await fakeProxy({ user: 'tsnet', password: 'pw' }, () => undefined);
    await expect(socks5Connect({ ...proxy, password: 'wrong' }, 'x.ts.net', 1)).rejects.toThrow(/refused this deck/);
  });

  it('says why the host could not be reached', async () => {
    const proxy = await fakeProxy({ user: 'tsnet', password: 'pw' }, () => undefined, 4);
    await expect(socks5Connect(proxy, 'x.ts.net', 1)).rejects.toThrow(/host unreachable/);
  });

  it('fails when nothing listens at the proxy', async () => {
    await expect(
      socks5Connect({ host: '127.0.0.1', port: 1, user: 'a', password: 'b' }, 'x.ts.net', 1, 2000),
    ).rejects.toThrow();
  });
});
