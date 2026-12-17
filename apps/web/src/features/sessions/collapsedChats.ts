import { z } from 'zod';

const KEY = 'deck-collapsed-chats';
const IdsSchema = z.array(z.string()).catch([]);

/** The chats whose children the person folded away; unreadable storage means none. */
export function loadCollapsed(): Set<string> {
  try {
    return new Set(IdsSchema.parse(JSON.parse(localStorage.getItem(KEY) ?? '[]')));
  } catch {
    return new Set();
  }
}

export function saveCollapsed(ids: ReadonlySet<string>): void {
  try {
    localStorage.setItem(KEY, JSON.stringify([...ids]));
  } catch {
    // Private mode or full storage: the fold just does not survive a reload.
  }
}
