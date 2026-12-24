import Fastify from 'fastify';
import { describe, expect, it, vi } from 'vitest';
import type { Container } from '../../container.js';
import { aiClientScope } from '../aiClientScope.js';
import { registerErrorHandler } from '../errors.js';
import { installApkRoute } from './installApkRoute.js';

async function app(phone: unknown) {
  const server = Fastify();
  registerErrorHandler(server);
  installApkRoute(server, { phone } as unknown as Container);
  await server.ready();
  return server;
}
const post = (server: Awaited<ReturnType<typeof app>>, path: string) =>
  server.inject({ method: 'POST', url: '/api/external/install-apk', payload: { path } });

describe('POST /api/external/install-apk', () => {
  it('opens the installer for an APK in Downloads, mapping /storage/emulated/0 to /sdcard', async () => {
    const request = vi.fn(async () => ({ staged: true, installerStarted: true }));
    const server = await app({ request });
    expect((await post(server, '/sdcard/Download/deck.apk')).json()).toMatchObject({ installerStarted: true });
    await post(server, '/storage/emulated/0/Download/deck.apk');
    expect(request).toHaveBeenNthCalledWith(1, 'POST', '/install/apk', { path: '/sdcard/Download/deck.apk' }, 90_000);
    expect(request).toHaveBeenNthCalledWith(2, 'POST', '/install/apk', { path: '/sdcard/Download/deck.apk' }, 90_000);
    await server.close();
  });
  it('refuses non-APK, escaping and foreign paths', async () => {
    const request = vi.fn();
    const server = await app({ request });
    for (const path of ['/etc/passwd', '/sdcard/Download/a.txt', '/sdcard/../etc/x.apk', '/storage/emulated/0/../x.apk'])
      expect((await post(server, path)).statusCode).toBe(400);
    expect(request).not.toHaveBeenCalled();
    await server.close();
  });
  it('is refused when phone access is off', async () => {
    expect((await post(await app(null), '/sdcard/Download/deck.apk')).statusCode).toBe(403);
  });
  it('is inside the external client scope', () => {
    expect(aiClientScope('POST', '/api/external/install-apk', '/api/external/install-apk')).toBe(true);
  });
});
