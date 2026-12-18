import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { SecretBroker } from '../../../application/SecretBroker.js';
import { EventBus } from '../../../domain/events.js';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { secretRequestRoutes } from './secretRequest.js';

describe('secret request route', () => {
  it('delivers the entered value only to its matching request consumer', async () => {
    const broker = new SecretBroker(new EventBus(), () => 'r1');
    const waiting = broker.request('s1', 'Enter token', 'test consumer', (secret) => ({
      accepted: secret === 'hidden',
    }));
    const server = Fastify();
    registerErrorHandler(server);
    secretRequestRoutes(server, { secretBroker: broker } as unknown as Container);
    const response = await server.inject({
      method: 'POST',
      url: '/api/sessions/s1/secret-request',
      payload: { requestId: 'r1', secret: 'hidden' },
    });
    expect(response.statusCode).toBe(200);
    await expect(waiting).resolves.toEqual({ accepted: true });
    await server.close();
  });
});
