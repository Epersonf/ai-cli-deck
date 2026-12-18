import type { Session } from '@deck/shared';

export interface TreeRow {
  session: Session;
  /** Levels under a top-level chat. */
  depth: number;
  /** Direct children, shown or not. */
  kids: number;
  collapsed: boolean;
}

/**
 * The chats in tree order: each one right after its parent. A chat whose parent is not in the list
 * is top level. Collapsed chats hide their descendants, except on the way to the open chat.
 */
export function chatTree(
  sessions: readonly Session[],
  collapsed: ReadonlySet<string>,
  activeId: string | null,
): TreeRow[] {
  const ids = new Set(sessions.map((s) => s.id));
  const byParent = new Map<string | null, Session[]>();
  for (const session of sessions) {
    const parentId = session.parentId ?? session.treeParentId;
    const parent = parentId !== null && ids.has(parentId) ? parentId : null;
    byParent.set(parent, [...(byParent.get(parent) ?? []), session]);
  }
  const rows: TreeRow[] = [];
  const walk = (parent: string | null, depth: number): boolean => {
    let hasActive = false;
    for (const session of byParent.get(parent) ?? []) {
      const at = rows.length;
      rows.push({ session, depth, kids: byParent.get(session.id)?.length ?? 0, collapsed: false });
      const below = walk(session.id, depth + 1);
      const row = rows[at];
      if (row && collapsed.has(session.id) && !below) {
        rows.length = at + 1;
        row.collapsed = true;
      }
      hasActive ||= below || session.id === activeId;
    }
    return hasActive;
  };
  walk(null, 0);
  return rows;
}
