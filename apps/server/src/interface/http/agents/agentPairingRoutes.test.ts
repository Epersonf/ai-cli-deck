import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { AgentPairing } from '../../../application/agents/AgentPairing.js';
import type { Container } from '../../container.js';
import { rememberNode } from './agentOf.js';
import { registerErrorHandler } from '../errors.js';
import { agentPairingRoutes } from './agentPairingRoutes.js';

const node = { id: 'nDUET', name: 'claude-duet-1', ip: '100.65.36.18' };

async function setup() {
  let n = 0;
  const pairing = new AgentPairing({
    now: () => 0, newId: () => `r${n++}`, newCode: () => '482913',
    store: { load: async () => [], save: async () => undefined }, audit: { record: () => undefined },
  });
  const app = Fastify();
  registerErrorHandler(app);
  app.addHook('onRequest', async (request) => { if (request.headers['x-node']) rememberNode(request, node); });
  agentPairingRoutes(app, { agentPairing: pairing } as unknown as Container);
  await app.ready();
  const asNode = { 'x-node': '1' };
  return { app, asNode };
}

describe('agent pairing routes', () => {
  it('shows the owner the code and never sends it to the asking client', async () => {
    const { app, asNode } = await setup();
    const asked = await app.inject({ method: 'POST', url: '/api/pairing/requests', headers: asNode, payload: { name: 'claude-duet', scopes: ['read'] } });
    expect(asked.statusCode).toBe(201);
    expect(asked.body).not.toContain('482913');
    const owner = (await app.inject('/api/pairing/agents')).json() as { pending: { code: string }[] };
    expect(owner.pending[0]?.code).toBe('482913');
  });

  it('pairs after the owner approves and the client answers with the code', async () => {
    const { app, asNode } = await setup();
    const { requestId } = (await app.inject({ method: 'POST', url: '/api/pairing/requests', headers: asNode, payload: { name: 'd', scopes: ['read'] } })).json() as { requestId: string };
    expect((await app.inject({ method: 'POST', url: `/api/pairing/requests/${requestId}/approve`, payload: { scopes: ['read'] } })).json()).toEqual({ paired: false });
    const wrong = await app.inject({ method: 'POST', url: `/api/pairing/requests/${requestId}/confirm`, headers: asNode, payload: { code: '000000' } });
    expect(wrong.statusCode).toBe(403);
    const right = await app.inject({ method: 'POST', url: `/api/pairing/requests/${requestId}/confirm`, headers: asNode, payload: { code: '482913' } });
    expect(right.json()).toMatchObject({ status: 'approved', scopes: ['read'] });
    expect(((await app.inject('/api/pairing/agents')).json() as { agents: unknown[] }).agents).toHaveLength(1);
  });

  it('also answers on the short /api/pair/:id/confirm path', async () => {
    const { app, asNode } = await setup();
    const { requestId } = (await app.inject({ method: 'POST', url: '/api/pairing/requests', headers: asNode, payload: { name: 'd', scopes: ['read'] } })).json() as { requestId: string };
    await app.inject({ method: 'POST', url: `/api/pairing/requests/${requestId}/approve`, payload: { scopes: ['read'] } });
    const right = await app.inject({ method: 'POST', url: `/api/pair/${requestId}/confirm`, headers: asNode, payload: { code: '482913' } });
    expect(right.json()).toMatchObject({ status: 'approved' });
  });

  it('tells the owner the request was approved and is waiting for the code', async () => {
    const { app, asNode } = await setup();
    const { requestId } = (await app.inject({ method: 'POST', url: '/api/pairing/requests', headers: asNode, payload: { name: 'd', scopes: ['read'] } })).json() as { requestId: string };
    await app.inject({ method: 'POST', url: `/api/pairing/requests/${requestId}/approve`, payload: { scopes: ['read'] } });
    const owner = (await app.inject('/api/pairing/agents')).json() as { pending: { approvedScopes: string[] | null }[] };
    expect(owner.pending[0]?.approvedScopes).toEqual(['read']);
  });

  it('rejects a code that is not six digits', async () => {
    const { app, asNode } = await setup();
    const { requestId } = (await app.inject({ method: 'POST', url: '/api/pairing/requests', headers: asNode, payload: { name: 'd', scopes: [] } })).json() as { requestId: string };
    const bad = await app.inject({ method: 'POST', url: `/api/pairing/requests/${requestId}/confirm`, headers: asNode, payload: { code: '12' } });
    expect(bad.statusCode).toBe(400);
  });
});
