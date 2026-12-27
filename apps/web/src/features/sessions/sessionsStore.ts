import type { Session } from '@deck/shared';
import { create } from 'zustand';
import { api } from '../../shared/api/endpoints';
import { activityOf } from './sessionTime';

export type View = 'chat' | 'files';

interface SessionsState {
  sessions: Session[];
  activeId: string | null;
  /** The integration group on screen instead of a session, or null. */
  groupId: string | null;
  view: View;
  openGroup(id: string): void;
  closeGroup(): void;
  refresh(): Promise<void>;
  upsert(session: Session): void;
  remove(id: string): Promise<void>;
  archive(id: string, archived: boolean): Promise<void>;
  rename(id: string, name: string | null): Promise<void>;
  /** Takes the chat out from under its parent in the chat tree. */
  freeFromTree(id: string): Promise<void>;
  /** Bases the session in another folder (Files, git and chats follow). */
  setFolder(id: string, path: string): Promise<void>;
  select(id: string): void;
  setView(view: View): void;
}

/** Most recent message first; a chat nobody wrote in yet counts from when it was created. */
export const newestFirst = (list: Session[]): Session[] =>
  [...list].sort((a, b) => activityOf(b).localeCompare(activityOf(a)));

export const useSessions = create<SessionsState>()((set, get) => ({
  sessions: [],
  activeId: null,
  groupId: null,
  view: 'chat',
  async refresh() {
    const sessions = newestFirst(await api.sessions());
    const { activeId } = get();
    const stillThere = sessions.some((s) => s.id === activeId);
    // Side chats (children) are never the active session: they open beside their parent.
    const first = sessions.find((s) => s.parentId === null)?.id ?? null;
    set({ sessions, activeId: stillThere ? activeId : first });
  },
  upsert(session) {
    const rest = get().sessions.filter((s) => s.id !== session.id);
    set({ sessions: newestFirst([...rest, session]) });
  },
  async remove(id) {
    await api.deleteSession(id);
    await get().refresh();
  },
  async archive(id, archived) {
    get().upsert(await api.archiveSession(id, archived));
    const { sessions, activeId } = get();
    if (archived && activeId === id) {
      set({ activeId: sessions.find((s) => s.parentId === null && s.archivedAt === null)?.id ?? null });
    }
  },
  async setFolder(id, path) {
    get().upsert(await api.setSessionFolder(id, path));
  },
  async freeFromTree(id) {
    get().upsert(await api.freeSessionFromTree(id));
  },
  async rename(id, name) {
    get().upsert(await api.renameSession(id, name));
  },
  select: (id) => set({ activeId: id, groupId: null, view: 'chat' }),
  openGroup: (groupId) => set({ groupId, view: 'chat' }),
  closeGroup: () => set({ groupId: null }),
  setView: (view) => set({ view }),
}));

export const useActiveSession = (): Session | undefined =>
  useSessions((s) => s.sessions.find((x) => x.id === s.activeId));
