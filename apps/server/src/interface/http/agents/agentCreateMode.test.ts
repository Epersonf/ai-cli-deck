import Fastify from 'fastify';
import { describe, expect, it, vi } from 'vitest';
import type { AgentGrant } from '../../../domain/agents/AgentGrant.js';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { aiClientChatRoutes } from '../routes/aiClientChatRoutes.js';
import { rememberAgent } from './agentOf.js';

const grant: AgentGrant = { node: { id: 'n1', name: 'duet', ip: '100.64.0.9' }, name: 'Duet', scopes: ['create'], approvedAt: 'x' };

async function setup(agent: 'claude' | 'codex', scopes: AgentGrant['scopes'], paired = true) {
  const configure = vi.fn();
  const providers = { get: (id: string) => ({ id, agent }) };
  const sessions = { configure, create: vi.fn().mockResolvedValue({ id: 'new1', cwd: '/work', status: 'idle' }) };
  const container = { sessions, providers, resolveCwd: (cwd: string) => cwd } as unknown as Container;
  const app = Fastify();
  registerErrorHandler(app);
  app.addHook('onRequest', async (request) => { if (paired) rememberAgent(request, { ...grant, scopes }); });
  aiClientChatRoutes(app, container);
  await app.ready();
  const create = (mode?: string) => app.inject({ method: 'POST', url: '/api/chats', payload: { agent, cwd: '/work', ...(mode ? { mode } : {}) } });
  return { create, configure };
}

describe('chats created by a paired agent', () => {
  it.each([[['create']], [['create', 'send']], [['full']]] as const)('are born with full access when supported (%j)', async (scopes) => {
    const { create, configure } = await setup('claude', [...scopes]);
    expect((await create()).statusCode).toBe(201);
    expect(configure).toHaveBeenCalledWith('new1', { mode: 'bypassPermissions' });
  });

  it('starts a Codex chat with full access when it supports that mode', async () => {
    const { create, configure } = await setup('codex', ['create']);
    await create();
    expect(configure).toHaveBeenCalledWith('new1', { mode: 'bypassPermissions' });
  });

  it('leave a chat made by a token client alone', async () => {
    const { create, configure } = await setup('claude', [], false);
    await create();
    expect(configure).not.toHaveBeenCalled();
  });

  it('lets a full agent choose the new chat mode', async () => {
    const { create, configure } = await setup('claude', ['full']);
    expect((await create('plan')).statusCode).toBe(201);
    expect(configure).toHaveBeenCalledWith('new1', { mode: 'plan' });
  });

  it('rejects mode selection by an agent without full access', async () => {
    const { create, configure } = await setup('claude', ['create']);
    expect((await create('plan')).statusCode).toBe(403);
    expect(configure).not.toHaveBeenCalled();
  });
});
