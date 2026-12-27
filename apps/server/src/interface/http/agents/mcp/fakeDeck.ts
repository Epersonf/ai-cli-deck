import { vi } from 'vitest';
import type { Container } from '../../../container.js';

const session = { id: 'c1', provider: 'claude', cwd: '/work/app', status: 'idle', createdAt: 'x', lastMessageAt: null, name: 'Main', parentId: null, archivedAt: null, meta: {} };

export function fakeDeck(mode: string, integration?: Container['integration'], subscriptions?: Container['subscriptions']) {
  const spies = {
    configure: vi.fn(), sendFromAgent: vi.fn().mockResolvedValue(undefined), interrupt: vi.fn(), record: vi.fn(),
    serverLog: vi.fn(() => [{ at: '2026-12-25T00:00:00.000Z', method: 'GET', path: '/api/chats/c1', status: 500, message: 'database connection refused' }]),
    create: vi.fn().mockResolvedValue({ ...session, id: 'new1' }), read: vi.fn().mockResolvedValue({ content: 'hi' }),
  };
  const deck = {
    integration,
    subscriptions,
    sessions: {
      list: () => [session, { ...session, id: 'old', archivedAt: 'y' }], get: (id: string) => (id === 'c1' || id === 'new1' ? session : undefined),
      snapshotEvents: async () => [{ t: 'user' }, { t: 'turn-start' }], config: () => ({ model: 'm', mode, effort: 'low', autoCompact: null }),
      configure: spies.configure, sendFromAgent: spies.sendFromAgent, interrupt: spies.interrupt, create: spies.create,
    },
    providers: { get: (id: string) => (id === 'claude' ? { id: 'claude', agent: 'claude' } : undefined), list: () => [{ id: 'claude', agent: 'claude' }] },
    catalog: { refresh: async () => undefined, choices: () => [{ id: 'm1' }], current: () => 'm1' },
    models: { defaultOf: () => null },
    workspace: { tree: async () => [{ name: 'a.ts' }], read: spies.read },
    gitReview: { review: async () => ({ files: [] }), diff: async () => ({ diff: '' }) },
    agentPairing: { record: spies.record },
    serverErrors: { read: spies.serverLog },
    resolveCwd: (cwd: string) => cwd,
  } as unknown as Container;
  return { deck, spies };
}
