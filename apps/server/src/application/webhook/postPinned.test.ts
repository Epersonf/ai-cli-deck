import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterEach, describe, expect, it } from 'vitest';
import { postPinned } from './postPinned';

let server: Server | null = null;
afterEach(() => new Promise((done) => (server ? server.close(done) : done(null))));

async function listen(status: number): Promise<{ port: number; hosts: string[] }> {
  const hosts: string[] = [];
  server = createServer((request, response) => {
    hosts.push(String(request.headers.host));
    response.statusCode = status;
    response.end();
  });
  await new Promise<void>((ready) => server?.listen(0, '127.0.0.1', ready));
  return { port: (server.address() as AddressInfo).port, hosts };
}

const base = { headers: {}, body: '{}', timeoutMs: 2000 };

describe('postPinned', () => {
  it('connects to the pinned IP, keeping the original name as Host, without resolving it', async () => {
    const { port, hosts } = await listen(204);
    const url = new URL(`http://rebind.invalid:${port}/hook`);
    expect(await postPinned({ ...base, url, addresses: ['127.0.0.1'] })).toBe(204);
    expect(hosts).toEqual([`rebind.invalid:${port}`]);
  });

  it('does not follow a redirect', async () => {
    const { port } = await listen(302);
    const url = new URL(`http://127.0.0.1:${port}/`);
    expect(await postPinned({ ...base, url, addresses: ['127.0.0.1'] })).toBe(302);
  });

  it('times out as a TimeoutError', async () => {
    server = createServer(() => undefined);
    await new Promise<void>((ready) => server?.listen(0, '127.0.0.1', ready));
    const url = new URL(`http://127.0.0.1:${(server.address() as AddressInfo).port}/`);
    await expect(
      postPinned({ ...base, url, addresses: ['127.0.0.1'], timeoutMs: 30 }),
    ).rejects.toMatchObject({ name: 'TimeoutError' });
  });
});
