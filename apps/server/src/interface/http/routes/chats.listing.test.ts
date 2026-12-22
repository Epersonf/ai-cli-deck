import Fastify from 'fastify';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Container } from '../../container.js';
import { chatRoutes } from './chats.js';
import { registerErrorHandler } from '../errors.js';

const apps: ReturnType<typeof Fastify>[] = [];
const base = { provider: 'claude', cwd: '/work', lastMessageAt: null };
const sessions = [
  { ...base, id: 'live', status: 'working', archivedAt: null },
  { ...base, id: 'old', status: 'idle', archivedAt: 'then' },
  { ...base, id: 'hidden', status: 'working', archivedAt: 'then' },
];

async function app() {
  const server = Fastify();
  apps.push(server);
  registerErrorHandler(server);
  chatRoutes(server, {
    sessions: { list: () => sessions, snapshotEvents: vi.fn(async (id: string) => (id === 'live' ? [1, 2, 3] : [1])) },
    chats: { titles: async () => ({}), list: async () => [] },
    providers: { get: () => ({ id: 'claude', agent: 'claude', label: 'Claude' }) },
    resolveCwd: (path: string) => path,
  } as unknown as Container);
  await server.ready();
  return server;
}

const ids = async (url: string): Promise<string[]> =>
  ((await (await app()).inject(url)).json() as { chats: { id: string }[] }).chats.map((chat) => chat.id);

afterEach(async () => {
  await Promise.all(apps.splice(0).map((server) => server.close()));
});

describe('GET /api/chats filters', () => {
  it('hides archived chats by default', async () => expect(await ids('/api/chats')).toEqual(['live']));
  it('archived=true lists only archived chats', async () => expect(await ids('/api/chats?archived=true')).toEqual(['old', 'hidden']));
  it('archived=all lists every chat', async () => expect(await ids('/api/chats?archived=all')).toHaveLength(3));
  it('status=working keeps archived chats that are still running when archived=all', async () =>
    expect(await ids('/api/chats?archived=all&status=working')).toEqual(['live', 'hidden']));
  it('reports the event count of each chat', async () => {
    const body = (await (await app()).inject('/api/chats?archived=all')).json() as { chats: { id: string; eventCount: number }[] };
    expect(body.chats.map((chat) => [chat.id, chat.eventCount])).toEqual([['live', 3], ['old', 1], ['hidden', 1]]);
  });
});
