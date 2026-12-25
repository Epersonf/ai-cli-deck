import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import type { Container } from '../../container.js';
import { setupAgents } from '../../../testing/agentKit.js';
import { registerErrorHandler } from '../errors.js';
import { agentRoutes } from './agent.js';

describe('agent server port allocation', () => {
  it('reserves a different available port for each simultaneous agent request', async () => {
    const { deps, a } = await setupAgents();
    const app = Fastify();
    registerErrorHandler(app);
    agentRoutes(app, deps as unknown as Container);

    const [first, second] = await Promise.all([
      app.inject({ method: 'POST', url: `/agent/${a.id}/port` }),
      app.inject({ method: 'POST', url: `/agent/${a.id}/port` }),
    ]);

    expect(first.statusCode).toBe(200);
    expect(second.statusCode).toBe(200);
    expect(first.json()).toEqual({ port: 4100 });
    expect(second.json()).toEqual({ port: 4101 });
    await app.close();
  });
});
