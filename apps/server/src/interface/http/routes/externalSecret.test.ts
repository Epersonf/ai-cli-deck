import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { SecretBroker } from '../../../application/SecretBroker.js';
import { EventBus } from '../../../domain/events.js';
import { registerErrorHandler } from '../errors.js';
import { externalSecretRoutes } from './externalSecret.js';
import { secretRequestRoutes } from './secretRequest.js';
import type { Container } from '../../container.js';

describe('external secret route', () => {
  it('asks the user without a chat and never returns the value', async () => {
    const bus = new EventBus();
    const broker = new SecretBroker(bus, () => 'r1');
    const seen: string[] = [];
    const server = Fastify();
    registerErrorHandler(server);
    externalSecretRoutes(server, {
      secretBroker: broker,
      defaultCwd: '/tmp',
      machine: { exec: async (_b, env) => { seen.push(env['TOKEN'] ?? ''); return { exitCode: 0, timedOut: false, truncated: false }; } },
    });
    secretRequestRoutes(server, { secretBroker: broker } as unknown as Container);
    const pending = server.inject({ method: 'POST', url: '/api/external/secret', payload: { prompt: 'Token', command: 'use-it', envName: 'TOKEN' } });
    await new Promise((r) => setTimeout(r, 20));
    const answer = await server.inject({ method: 'POST', url: '/api/sessions/external/secret-request', payload: { requestId: 'r1', secret: 'hunter2' } });
    expect(answer.statusCode).toBe(200);
    const response = await pending;
    expect(response.json()).toEqual({ exitCode: 0, timedOut: false, truncated: false });
    expect(response.body).not.toContain('hunter2');
    expect(seen).toEqual(['hunter2']);
    await server.close();
  });

  it('rejects an invalid environment variable name', async () => {
    const server = Fastify();
    registerErrorHandler(server);
    externalSecretRoutes(server, { secretBroker: new SecretBroker(new EventBus()), defaultCwd: '/', machine: { exec: async () => ({ exitCode: 0, timedOut: false, truncated: false }) } });
    const response = await server.inject({ method: 'POST', url: '/api/external/secret', payload: { prompt: 'x', command: 'y', envName: 'A;rm' } });
    expect(response.statusCode).toBe(400);
    await server.close();
  });
});
