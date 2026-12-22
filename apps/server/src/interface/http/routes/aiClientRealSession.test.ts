import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../../../testing/harness.js';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { aiClientChatRoutes } from './aiClientChatRoutes.js';

const apps: ReturnType<typeof Fastify>[] = [];

/** The external client routes over the real SessionManager; only the provider process is emulated. */
async function setup() {
  const h = createHarness();
  const server = Fastify();
  apps.push(server);
  registerErrorHandler(server);
  aiClientChatRoutes(server, { sessions: h.sessions, providers: h.providers, catalog: h.catalog, models: h.models, chats: h.chats, resolveCwd: (p: string) => p } as unknown as Container);
  await server.ready();
  const chat = await h.sessions.create({ ...agentBody() });
  return { h, server, id: chat.id };
}

afterEach(async () => { await Promise.all(apps.splice(0).map((server) => server.close())); });

describe('external client HTTP routes against a real session', () => {
  it('a message to an idle chat starts a provider run carrying the text and its origin', async () => {
    const { h, server, id } = await setup();
    expect(h.agent.runs).toHaveLength(0);
    const reply = await server.inject({ method: 'POST', url: `/api/chats/${id}/messages`, payload: { text: 'wake and work', author: 'remote-client' } });
    expect(reply.statusCode).toBe(202);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(h.agent.runs).toHaveLength(1);
    expect(JSON.stringify(h.agent.last.sent)).toContain('wake and work');
    const [event] = await h.sessions.snapshotEvents(id);
    expect(event).toMatchObject({ t: 'user', text: 'wake and work', origin: { name: 'remote-client' } });
  });

  it('POST /api/chats/:id/stop interrupts the live provider run', async () => {
    const { h, server, id } = await setup();
    await server.inject({ method: 'POST', url: `/api/chats/${id}/messages`, payload: { text: 'long task', author: 'remote-client' } });
    await new Promise((resolve) => setTimeout(resolve, 20));
    const run = h.agent.last;
    expect(run.interrupted).toBe(0);
    const stopped = await server.inject({ method: 'POST', url: `/api/chats/${id}/stop` });
    expect(stopped.json()).toEqual({ id, stopped: true });
    expect(run.interrupted).toBe(1);
    expect((await server.inject({ method: 'POST', url: '/api/chats/missing/stop' })).statusCode).toBe(404);
  });
});
