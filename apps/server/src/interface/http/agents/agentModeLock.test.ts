import Fastify from 'fastify';
import { describe, expect, it, vi } from 'vitest';
import type { AgentGrant } from '../../../domain/agents/AgentGrant.js';
import { registerErrorHandler } from '../errors.js';
import type { Container } from '../../container.js';
import { aiClientChatRoutes } from '../routes/aiClientChatRoutes.js';
import { rememberAgent } from './agentOf.js';

const grant: AgentGrant = { node: { id: 'n1', name: 'duet', ip: '100.64.0.9' }, name: 'Duet', scopes: ['send'], approvedAt: 'x' };

async function setup(paired: boolean, scopes: AgentGrant['scopes'] = ['send']) {
  const configure = vi.fn();
  const sendFromAgent = vi.fn().mockResolvedValue(undefined);
  const container = { sessions: { configure, sendFromAgent } } as unknown as Container;
  const app = Fastify();
  registerErrorHandler(app);
  app.addHook('onRequest', async (request) => { if (paired) rememberAgent(request, { ...grant, scopes }); });
  aiClientChatRoutes(app, container);
  await app.ready();
  return { app, configure, sendFromAgent };
}
const send = (app: Awaited<ReturnType<typeof setup>>['app'], config: object) =>
  app.inject({ method: 'POST', url: '/api/chats/c1/messages', payload: { text: 'hi', config } });

describe('messages sent by a paired agent', () => {
  it('may not change the permission mode, and nothing is sent', async () => {
    const { app, configure, sendFromAgent } = await setup(true);
    const reply = await send(app, { mode: 'bypassPermissions' });
    expect(reply.statusCode).toBe(403);
    expect(configure).not.toHaveBeenCalled();
    expect(sendFromAgent).not.toHaveBeenCalled();
  });

  it('may still choose the model and effort', async () => {
    const { app, configure } = await setup(true);
    expect((await send(app, { model: 'm2', effort: 'high' })).statusCode).toBe(202);
    expect(configure).toHaveBeenCalledWith('c1', { model: 'm2', effort: 'high' });
  });

  it('may change it with full access, like a client that holds the deck token', async () => {
    const { app, configure } = await setup(true, ['full']);
    expect((await send(app, { mode: 'plan' })).statusCode).toBe(202);
    expect(configure).toHaveBeenCalledWith('c1', { mode: 'plan' });
  });

  it('is not held back for a client that holds the deck token', async () => {
    const { app, configure } = await setup(false);
    expect((await send(app, { mode: 'plan' })).statusCode).toBe(202);
    expect(configure).toHaveBeenCalledWith('c1', { mode: 'plan' });
  });
});
