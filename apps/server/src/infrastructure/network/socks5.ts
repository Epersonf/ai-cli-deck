import { connect, type Socket } from 'node:net';
import { Agent } from 'node:http';
import type { Duplex } from 'node:stream';

/** A SOCKS5 proxy that needs a user and password (tsnet's, onto the tailnet). */
export interface SocksProxy {
  host: string;
  port: number;
  user: string;
  password: string;
}

const REPLIES: Record<number, string> = {
  1: 'general failure',
  2: 'not allowed',
  3: 'network unreachable',
  4: 'host unreachable',
  5: 'connection refused',
  6: 'TTL expired',
  7: 'command not supported',
  8: 'address type not supported',
};

/** Reads exactly `size` bytes from a socket, keeping whatever else arrives for the next read. */
function reader(socket: Socket) {
  let buffer = Buffer.alloc(0);
  let wake: (() => void) | null = null;
  let failure: Error | null = null;
  socket.on('data', (chunk: Buffer) => {
    buffer = Buffer.concat([buffer, chunk]);
    wake?.();
  });
  const fail = (error: Error) => {
    failure ??= error;
    wake?.();
  };
  socket.once('error', fail);
  socket.once('close', () => fail(new Error('The proxy closed the connection')));
  return async (size: number): Promise<Buffer> => {
    while (buffer.length < size) {
      if (failure) throw failure;
      await new Promise<void>((resolve) => (wake = resolve));
    }
    wake = null;
    const out = buffer.subarray(0, size);
    buffer = buffer.subarray(size);
    return out;
  };
}

/** Opens a TCP connection to `host:port` through the proxy (RFC 1928 with user/password, RFC 1929). */
export async function socks5Connect(
  proxy: SocksProxy,
  host: string,
  port: number,
  timeoutMs = 15_000,
): Promise<Socket> {
  const socket = connect({ host: proxy.host, port: proxy.port });
  const timer = setTimeout(() => socket.destroy(new Error('The proxy did not answer in time')), timeoutMs);
  try {
    await new Promise<void>((resolve, reject) => {
      socket.once('connect', resolve);
      socket.once('error', reject);
    });
    const read = reader(socket);
    socket.write(Buffer.from([5, 1, 2]));
    const method = await read(2);
    if (method[0] !== 5 || method[1] !== 2) throw new Error('The proxy refused to sign in');
    const user = Buffer.from(proxy.user);
    const password = Buffer.from(proxy.password);
    socket.write(Buffer.concat([Buffer.from([1, user.length]), user, Buffer.from([password.length]), password]));
    const auth = await read(2);
    if (auth[1] !== 0) throw new Error('The proxy refused this deck');
    const name = Buffer.from(host);
    if (name.length > 255) throw new Error('Host name too long');
    const target = Buffer.alloc(2);
    target.writeUInt16BE(port);
    socket.write(Buffer.concat([Buffer.from([5, 1, 0, 3, name.length]), name, target]));
    const head = await read(4);
    if (head[1] !== 0) throw new Error(`Cannot reach ${host}:${port} (${REPLIES[head[1] ?? 1] ?? 'failed'})`);
    const skip = head[3] === 1 ? 4 + 2 : head[3] === 4 ? 16 + 2 : (await read(1))[0]! + 2;
    await read(skip);
    socket.removeAllListeners('data');
    socket.removeAllListeners('close');
    socket.removeAllListeners('error');
    return socket;
  } catch (error) {
    socket.destroy();
    throw error instanceof Error ? error : new Error('SOCKS5 failed');
  } finally {
    clearTimeout(timer);
  }
}

/** An HTTP agent whose connections go through the proxy, so `ws` can use it for a WebSocket. */
export class SocksAgent extends Agent {
  constructor(private readonly proxy: SocksProxy, private readonly timeoutMs?: number) {
    super({ keepAlive: false });
  }

  override createConnection(
    options: { host?: string | null; hostname?: string | null; port?: number | string | null },
    callback?: (error: Error | null, stream: Duplex) => void,
  ): Duplex | null | undefined {
    const host = options.hostname ?? options.host ?? '';
    const port = Number(options.port ?? 80);
    socks5Connect(this.proxy, host, port, this.timeoutMs).then(
      (socket) => callback?.(null, socket),
      (error: unknown) => callback?.(error instanceof Error ? error : new Error('SOCKS5 failed'), undefined as never),
    );
    return undefined;
  }
}
