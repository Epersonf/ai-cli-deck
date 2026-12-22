import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../../../testing/harness.js';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { sessionRoutes } from './sessions.js';

async function setup() {
  const h = createHarness();
  const server = Fastify();
  registerErrorHandler(server);
  sessionRoutes(server, { sessions: h.sessions } as unknown as Container);
  await server.ready();
  const parent = await h.sessions.create(agentBody());
  const child = await h.sessions.create(agentBody(), { treeParentId: parent.id });
  return { h, server, parent, child };
}
const free = (server: Awaited<ReturnType<typeof setup>>['server'], id: string) =>
  server.inject({ method: 'DELETE', url: `/api/sessions/${id}/tree-parent` });

describe('setting a chat free from the tree', () => {
  it('stops an active provider run through the session API', async () => {
    const { h, server, child } = await setup();
    await h.sessions.send(child.id, 'keep running');
    const activeRun = h.agent.last;
    const res = await server.inject({ method: 'POST', url: `/api/sessions/${child.id}/interrupt` });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ id: child.id, stopped: true });
    expect(activeRun.interrupted).toBe(1);
  });

  it('removes the parent and tells the clients', async () => {
    const { h, server, child } = await setup();
    h.events.length = 0;
    const res = await free(server, child.id);
    expect(res.statusCode).toBe(200);
    expect(res.json().treeParentId).toBeNull();
    expect(h.sessions.get(child.id)?.treeParentId).toBeNull();
    expect(h.events.some((e) => e.kind === 'session' && e.session.id === child.id)).toBe(true);
  });

  it('keeps working on a chat that is already loose', async () => {
    const { server, parent } = await setup();
    const res = await free(server, parent.id);
    expect(res.statusCode).toBe(200);
    expect(res.json().treeParentId).toBeNull();
  });

  it('answers 404 for an unknown chat', async () => {
    const { server } = await setup();
    expect((await free(server, 'nope')).statusCode).toBe(404);
  });
});
