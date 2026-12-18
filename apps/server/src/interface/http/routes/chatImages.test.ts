import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../../../testing/harness.js';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { sessionRoutes } from './sessions.js';

describe('chat image route', () => {
  it('does not cache provider availability across app resumes', async () => {
    const server = Fastify();
    registerErrorHandler(server);
    sessionRoutes(server, {
      providers: { list: () => [] },
      profiles: { has: () => false },
      providerStatus: async () => ({ status: 'ready' }),
    } as unknown as Container);
    await server.ready();
    const response = await server.inject('/api/providers');
    expect(response.headers['cache-control']).toBe('no-store');
    await server.close();
  });

  it('serves image bytes separately from replay payloads', async () => {
    const h = createHarness();
    const server = Fastify();
    registerErrorHandler(server);
    sessionRoutes(server, { sessions: h.sessions } as unknown as Container);
    await server.ready();
    const session = await h.sessions.create(agentBody());
    await h.sessions.send(session.id, 'show image');
    h.agent.runs[0]?.sink.event({
      t: 'image', id: 'image-1', mediaType: 'image/png', data: 'large-base64', name: 'chart.png',
    });
    const response = await server.inject(`/api/sessions/${session.id}/images/image-1`);
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ mediaType: 'image/png', data: 'large-base64', name: 'chart.png' });
    expect((await h.sessions.snapshot(session.id)).events.find((event) => event.t === 'image')).toMatchObject({ data: 'large-base64' });
    expect((await server.inject(`/api/sessions/${session.id}/images/missing`)).statusCode).toBe(404);
    await server.close();
  });
});
