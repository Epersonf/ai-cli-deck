import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import type { AgentGrant } from '../../../domain/agents/AgentGrant.js';
import type { Container } from '../../container.js';
import { rememberAgent } from './agentOf.js';
import { agentRules } from './agentRules.js';

const grant: AgentGrant = { node: { id: 'n1', name: 'duet', ip: '100.64.0.9' }, name: 'Duet', scopes: ['send'], approvedAt: '2026-12-23T12:00:00Z' };

async function setup(mode: string) {
  const recorded: string[] = [];
  const container = {
    sessions: { snapshot: async () => ({ config: { mode } }) },
    agentPairing: { record: (event: { detail: string }) => recorded.push(event.detail) },
    resolveCwd: (cwd: string) => cwd,
  } as unknown as Container;
  const app = Fastify();
  app.addHook('onRequest', async (request) => rememberAgent(request, grant));
  agentRules(app, container, () => ['/work']);
  app.post('/api/chats/:id/messages', async () => ({ accepted: true }));
  app.post('/api/chats', async () => ({ id: 'new' }));
  await app.ready();
  return { app, recorded };
}

describe('agent rules', () => {
  it.each(['default', 'plan', 'acceptEdits', 'auto', 'bypassPermissions'])('lets the send scope reach a chat in %s mode', async (mode) => {
    const { app } = await setup(mode);
    const reply = await app.inject({ method: 'POST', url: '/api/chats/c1/messages', payload: { text: 'hi' } });
    expect(reply.statusCode).toBe(200);
  });

  it('still keeps new chats inside the allowed folders', async () => {
    const { app } = await setup('default');
    const outside = await app.inject({ method: 'POST', url: '/api/chats', payload: { cwd: '/etc' } });
    expect(outside.statusCode).toBeGreaterThanOrEqual(400);
    const inside = await app.inject({ method: 'POST', url: '/api/chats', payload: { cwd: '/work/app' } });
    expect(inside.statusCode).toBe(200);
  });
});
