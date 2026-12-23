import type { Session } from '@deck/shared';

/** The chats worth keeping alive on screen: archived ones stay out (no socket, no panels) until opened. */
export function mountedSessions(sessions: readonly Session[], activeId: string | null): Session[] {
  const active = sessions.find((s) => s.id === activeId);
  const openRoot = active?.parentId ?? active?.id ?? null;
  const kept = new Set(
    sessions.filter((s) => s.parentId === null && (s.archivedAt === null || s.id === openRoot)).map((s) => s.id),
  );
  return sessions.filter((s) => (s.parentId === null ? kept.has(s.id) : kept.has(s.parentId)));
}
