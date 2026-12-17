import type { Session } from '@deck/shared';

/** True when `parentId` is `id` or one of its descendants: hanging `id` there would close a loop. */
export function underItself(
  sessions: readonly Session[],
  id: string,
  parentId: string,
): boolean {
  const parents = new Map(sessions.map((s) => [s.id, s.treeParentId]));
  const seen = new Set<string>();
  for (let at: string | null | undefined = parentId; at; at = parents.get(at)) {
    if (at === id) return true;
    if (seen.has(at)) return false;
    seen.add(at);
  }
  return false;
}
