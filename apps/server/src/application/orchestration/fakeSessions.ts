import type { ChatEvent, Session } from '@deck/shared';
import { invalid } from '../../domain/errors.js';
import { underItself } from '../tree/underItself.js';
import type { OrchestrationSessions } from './OrchestrationSessions.js';

export const sessionOf = (id: string, patch: Partial<Session> = {}): Session => ({
  id,
  provider: 'claude',
  cwd: `/work/${id}`,
  status: 'idle',
  createdAt: '2026-01-01T00:00:00.000Z',
  lastMessageAt: null,
  previewUrl: null,
  port: 4000,
  worktree: { enabled: false, path: null, branch: null },
  sharedCwdWith: [],
  name: null,
  parentId: null,
  treeParentId: null,
  archivedAt: null,
  meta: {},
  ...patch,
});

/** In-memory sessions for the orchestration tests; `busy` holds the ids that are answering. */
export function fakeSessions(initial: Session[]) {
  const all = new Map(initial.map((s) => [s.id, s]));
  const busy = new Set<string>();
  const firsts = new Map<string, string>();
  const events = new Map<string, ChatEvent[]>();
  /** The chats whose text was read, in order. */
  const read: string[] = [];
  const sent: { id: string; text: string; origin?: { sessionId: string; name: string } }[] = [];
  let next = 0;
  const sessions: OrchestrationSessions = {
    get: (id) => all.get(id),
    list: () => [...all.values()],
    create: async (body, options) => {
      next += 1;
      const made = sessionOf(`new${next}`, {
        provider: body.provider,
        cwd: body.cwd,
        meta: options?.meta ?? {},
        treeParentId: options?.treeParentId ?? null,
      });
      all.set(made.id, made);
      return made;
    },
    sendOrQueue: async (id, text, _images, _steer, origin) => {
      sent.push({ id, text, ...(origin && { origin }) });
    },
    setTreeParent: async (id, treeParentId) => {
      if (treeParentId !== null && underItself([...all.values()], id, treeParentId))
        throw invalid('That would make a loop');
      const session = { ...(all.get(id) as Session), treeParentId };
      all.set(id, session);
      return session;
    },
    archive: async (id, archived) => {
      const archivedAt = archived ? '2026-01-02T00:00:00.000Z' : null;
      const session = { ...(all.get(id) as Session), archivedAt };
      all.set(id, session);
      return session;
    },
    snapshotEvents: async (id) => {
      read.push(id);
      return events.get(id) ?? [];
    },
    isBusy: (id) => busy.has(id),
    lastAnswer: (id) => `answer of ${id}`,
    firstRequest: async (id) => firsts.get(id) ?? '',
  };
  return { sessions, busy, sent, all, firsts, events, read };
}
