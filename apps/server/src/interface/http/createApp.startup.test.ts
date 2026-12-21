import { afterEach, describe, expect, it } from 'vitest';
import type { Container } from '../container.js';
import { createApp } from './createApp.js';

const apps: Awaited<ReturnType<typeof createApp>>[] = [];

function inertContainer(): Container {
  const inert = new Proxy(() => undefined, {
    get: () => inert,
    apply: () => undefined,
  });
  return new Proxy(
    {
      staticDir: null,
      security: {
        bindHost: '127.0.0.1',
        allowedHosts: [],
        isValidToken: () => false,
        allowedOrigins: [],
      },
    } as unknown as Container,
    {
      get(target, key, receiver) {
        return Reflect.has(target, key) ? Reflect.get(target, key, receiver) : inert;
      },
    },
  );
}

afterEach(async () => {
  await Promise.all(apps.splice(0).map((app) => app.close()));
});

describe('HTTP server startup', () => {
  it('registers the complete production route set without conflicts', async () => {
    const app = await createApp(inertContainer());
    apps.push(app);
    await app.ready();
    expect(app.hasRoute({ method: 'GET', url: '/api/chats' })).toBe(true);
  });
});
