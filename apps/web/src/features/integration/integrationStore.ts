import { create } from 'zustand';
import { integrationApi, type IntegrationEntry } from '../../shared/api/integrationApi';

interface IntegrationState {
  chats: IntegrationEntry[];
  /** The chat being read, or null. */
  openId: string | null;
  refresh(): Promise<void>;
  open(id: string): void;
  close(): void;
  rename(id: string, title: string): Promise<void>;
  archive(id: string, archived: boolean): Promise<void>;
  remove(id: string): Promise<void>;
}

export const useIntegration = create<IntegrationState>()((set, get) => ({
  chats: [],
  openId: null,
  async refresh() {
    set({ chats: (await integrationApi.list()).chats });
  },
  open: (openId) => set({ openId }),
  close: () => set({ openId: null }),
  async rename(id, title) {
    await integrationApi.rename(id, title);
    await get().refresh();
  },
  async archive(id, archived) {
    await integrationApi.archive(id, archived);
    await get().refresh();
  },
  async remove(id) {
    await integrationApi.remove(id);
    if (get().openId === id) set({ openId: null });
    await get().refresh();
  },
}));
