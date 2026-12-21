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
  };
  const server = Fastify();
  apps.push(server);
  registerErrorHandler(server);
  const container = {
    sessions,
    chats: { titles: vi.fn(() => ({})), list: vi.fn(() => []) },
    providers: { get: () => ({ id: 'claude', agent: 'claude', label: 'Claude' }) },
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
});
