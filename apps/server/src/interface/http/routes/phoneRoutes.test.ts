import Fastify from 'fastify';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { phoneRoutes } from './phoneRoutes.js';

const servers: ReturnType<typeof Fastify>[] = [];
afterEach(async () => Promise.all(servers.splice(0).map((server) => server.close())));

async function app(phone: unknown) {
  const server = Fastify();
  servers.push(server);
  registerErrorHandler(server);
  phoneRoutes(server, { phone } as unknown as Container);
  await server.ready();
  return server;
}

describe('phone routes for external clients', () => {
  it('reads memory, storage, sensors, network, battery and device from the phone', async () => {
    const request = vi.fn(async (_method: string, path: string) => ({ path }));
    const server = await app({ request });
    for (const kind of ['memory', 'storage', 'sensors', 'network', 'battery', 'device'])
      expect((await server.inject(`/api/phone/${kind}`)).json()).toEqual({ path: `/${kind}` });
    expect((await server.inject('/api/phone/secrets')).statusCode).toBe(400);
  });

  it('turns the torch on and off and forwards the phone confirmation', async () => {
    const request = vi.fn(async () => ({ on: true, confirmed: true }));
    const server = await app({ request });
    const response = await server.inject({ method: 'POST', url: '/api/phone/torch', payload: { on: true } });
    expect(response.json()).toMatchObject({ on: true, confirmed: true });
    expect(request).toHaveBeenCalledWith('POST', '/torch', { on: true }, 15_000);
  });

  it('installs only .apk files under /sdcard or /root', async () => {
    const request = vi.fn(async () => ({ staged: true }));
    const server = await app({ request });
    const post = (path: string) => server.inject({ method: 'POST', url: '/api/phone/install-apk', payload: { path } });
    expect((await post('/sdcard/Download/deck.apk')).statusCode).toBe(200);
    expect((await post('/etc/passwd')).statusCode).toBe(400);
    expect((await post('/sdcard/../etc/x.apk')).statusCode).toBe(400);
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('refuses everything when phone access is off', async () => {
    const server = await app(null);
    expect((await server.inject('/api/phone/memory')).statusCode).toBe(403);
  });
});
