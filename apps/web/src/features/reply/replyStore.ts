import { excerptOf } from '@deck/shared';
import { create } from 'zustand';

export interface Reply {
  id: string;
  author: string;
  excerpt: string;
}

interface ReplyState {
  /** The message each chat's box is answering. */
  byId: Record<string, Reply | undefined>;
  start(chatId: string, id: string, author: string, text: string): void;
  clear(chatId: string): void;
}

export const useReply = create<ReplyState>()((set) => ({
  byId: {},
  start: (chatId, id, author, text) => set((s) => ({ byId: { ...s.byId, [chatId]: { id, author, excerpt: excerptOf(text) } } })),
  clear: (chatId) => set((s) => ({ byId: { ...s.byId, [chatId]: undefined } })),
}));
