import { create } from 'zustand';
import { loadCollapsed, saveCollapsed } from './collapsedChats';

interface CollapsedState {
  ids: ReadonlySet<string>;
  toggle(id: string): void;
}

/** Which chats of the tree are folded; it is kept across reloads. */
export const useCollapsed = create<CollapsedState>()((set, get) => ({
  ids: loadCollapsed(),
  toggle(id) {
    const next = new Set(get().ids);
    if (!next.delete(id)) next.add(id);
    saveCollapsed(next);
    set({ ids: next });
  },
}));
