import type { RoutineView } from '@deck/shared';
import { create } from 'zustand';
import { routineApi } from '../../shared/api/routineApi';

interface RoutinesState {
  open: boolean;
  items: RoutineView[];
  show(): void;
  close(): void;
  refresh(): Promise<void>;
  remove(id: string): Promise<void>;
  runNow(id: string): Promise<void>;
}

export const useRoutines = create<RoutinesState>()((set, get) => ({
  open: false,
  items: [],
  show: () => set({ open: true }),
  close: () => set({ open: false }),
  async refresh() { set({ items: (await routineApi.list()).routines }); },
  async remove(id) { await routineApi.remove(id); await get().refresh(); },
  async runNow(id) { await routineApi.runNow(id); await get().refresh(); },
}));
