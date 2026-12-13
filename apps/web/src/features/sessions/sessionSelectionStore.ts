import { create } from 'zustand';

interface SessionSelectionState {
  ids: string[];
  anchorId: string | null;
  begin(id: string): void;
  toggle(id: string): void;
  addRange(ids: readonly string[], anchorId: string): void;
  set(ids: string[]): void;
  clear(): void;
}

export const useSessionSelection = create<SessionSelectionState>()((set) => ({
  ids: [],
  anchorId: null,
  begin: (id) => set({ ids: [id], anchorId: id }),
  toggle: (id) =>
    set((state) => {
      if (state.ids.includes(id)) {
        const ids = state.ids.filter((selected) => selected !== id);
        return {
          ids,
          anchorId: state.anchorId === id ? (ids.at(-1) ?? null) : state.anchorId,
        };
      }
      return { ids: [...state.ids, id], anchorId: state.anchorId ?? id };
    }),
  addRange: (range, anchorId) =>
    set((state) => ({ ids: [...new Set([...state.ids, ...range])], anchorId })),
  set: (ids) =>
    set((state) => ({
      ids,
      anchorId:
        state.anchorId !== null && ids.includes(state.anchorId) ? state.anchorId : (ids[0] ?? null),
    })),
  clear: () => set({ ids: [], anchorId: null }),
}));
