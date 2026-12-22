import Fastify from 'fastify';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Container } from '../../container.js';
import { chatRoutes } from './chats.js';
import { registerErrorHandler } from '../errors.js';
import { aiClientChatRoutes } from './aiClientChatRoutes.js';

const apps: ReturnType<typeof Fastify>[] = [];

async function app() {
  const session = { id: 'chat-1', provider: 'claude', cwd: '/work', status: 'idle', lastMessageAt: null, archivedAt: null };
  const sessions = {
    list: vi.fn(() => [session]),
    create: vi.fn(async () => session),
    get: vi.fn(() => session),
    snapshotEvents: vi.fn(async () => [{ t: 'text', id: 'event-1', text: 'done', at: 'now' }]),
    sendFromAgent: vi.fn(async () => undefined),
    remove: vi.fn(async () => undefined),
    archive: vi.fn(async () => ({ ...session, archivedAt: 'now' })),
    answer: vi.fn(),
    configure: vi.fn(),
    interrupt: vi.fn(),
    config: vi.fn(() => ({ model: 'opus', effort: 'high', mode: 'default', autoCompact: 50000 })),
  };
  const server = Fastify();
  apps.push(server);
  registerErrorHandler(server);
  const container = {
    sessions,
    chats: { titles: vi.fn(() => ({})), list: vi.fn(() => []) },
    providers: { get: (id: string) => (id === 'missing' ? undefined : { id: 'claude', agent: 'claude', label: 'Claude' }) },
    catalog: { refresh: vi.fn(async () => undefined), choices: () => [{ id: 'opus', label: 'Opus', description: null }], current: () => 'opus' },
    models: { defaultOf: () => null },
    resolveCwd: (path: string) => path,
  } as unknown as Container;
  chatRoutes(server, container);
  aiClientChatRoutes(server, container);
  await server.ready();
  return { server, sessions };
}

afterEach(async () => {
  await Promise.all(apps.splice(0).map((server) => server.close()));
});

describe('AI client chat API', () => {
  it('lists chats through the generic chat endpoint', async () => {
    const { server, sessions } = await app();
    expect((await server.inject('/api/chats')).json()).toMatchObject({
      chats: [{ id: 'chat-1', title: 'New chat', profile: 'Claude', profileId: 'claude', agent: 'claude', cwd: '/work' }],
      total: 1,
    });
    expect(sessions.list).toHaveBeenCalledOnce();
  });

  it('creates chats in a profile and accepts any caller display name', async () => {
    const { server, sessions } = await app();
    const created = await server.inject({ method: 'POST', url: '/api/chats', payload: {
      agent: 'claude', profile: 'claude', model: 'sonnet', cwd: '/work',
    } });
    expect(created.statusCode).toBe(201);
    expect(sessions.create).toHaveBeenCalledWith(expect.objectContaining({ provider: 'claude', cwd: '/work' }), { meta: { model: 'sonnet' } });
    const sent = await server.inject({ method: 'POST', url: '/api/chats/chat-1/messages', payload: { text: 'Do the work', author: 'Claude Duet' } });
    expect(sent.statusCode).toBe(202);
    expect(sent.json()).toMatchObject({ author: 'Claude Duet' });
    expect(sessions.sendFromAgent).toHaveBeenCalledWith('chat-1', 'Do the work', expect.objectContaining({ name: 'Claude Duet', sessionId: 'ai-client-integration' }));
  });

  it('returns bounded event pages for polling', async () => {
    const { server } = await app();
    const response = await server.inject('/api/chats/chat-1/events?after=0&limit=1');
    expect(response.json()).toMatchObject({ id: 'chat-1', status: 'idle', eventCount: 1, nextAfter: 1, hasMore: false });
  });

  it('lists the models and parameters a profile offers', async () => {
    const { server } = await app();
    const response = await server.inject('/api/providers/claude/models');
    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ profile: 'claude', defaultModel: 'opus', models: [{ id: 'opus' }], efforts: ['low', 'medium', 'high', 'xhigh', 'max'] });
    expect((await server.inject('/api/providers/missing/models')).statusCode).toBe(404);
  });

  it('reads and patches per-chat parameters, rejecting invalid values', async () => {
    const { server, sessions } = await app();
    const patched = await server.inject({ method: 'PATCH', url: '/api/chats/chat-1/config', payload: { effort: 'low', autoCompact: 'off', model: null } });
    expect(patched.statusCode).toBe(200);
    expect(sessions.configure).toHaveBeenCalledWith('chat-1', { effort: 'low', autoCompact: 'off', model: null });
    expect((await server.inject('/api/chats/chat-1/config')).json()).toMatchObject({ effort: 'high' });
    expect((await server.inject({ method: 'PATCH', url: '/api/chats/chat-1/config', payload: { effort: 'turbo' } })).statusCode).toBe(400);
    expect((await server.inject({ method: 'PATCH', url: '/api/chats/chat-1/config', payload: {} })).statusCode).toBe(400);
  });

  it('applies per-message parameters before sending', async () => {
    const { server, sessions } = await app();
    const sent = await server.inject({ method: 'POST', url: '/api/chats/chat-1/messages', payload: { text: 'hi', config: { effort: 'max' } } });
    expect(sent.statusCode).toBe(202);
    expect(sessions.configure).toHaveBeenCalledWith('chat-1', { effort: 'max' });
    expect(sessions.configure.mock.invocationCallOrder[0]).toBeLessThan(sessions.sendFromAgent.mock.invocationCallOrder[0] ?? 0);
  });

  it('stops the running turn of a chat through the provider interrupt', async () => {
    const { server, sessions } = await app();
    const stopped = await server.inject({ method: 'POST', url: '/api/chats/chat-1/stop' });
    expect(stopped.json()).toEqual({ id: 'chat-1', stopped: true });
    expect(sessions.interrupt).toHaveBeenCalledWith('chat-1');
  });
});
