import { create } from 'zustand';
import { integrationApi, type IntegrationEntry } from '../../shared/api/integrationApi';
import { useSessions } from '../sessions/sessionsStore';

interface IntegrationState {
  chats: IntegrationEntry[];
  refresh(): Promise<void>;
  rename(id: string, title: string): Promise<void>;
  archive(id: string, archived: boolean): Promise<void>;
  remove(id: string): Promise<void>;
}

export const useIntegration = create<IntegrationState>()((set, get) => ({
  chats: [],
  async refresh() {
    set({ chats: (await integrationApi.list()).chats });
  },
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
    if (useSessions.getState().groupId === id) useSessions.getState().closeGroup();
    await get().refresh();
  },
}));
