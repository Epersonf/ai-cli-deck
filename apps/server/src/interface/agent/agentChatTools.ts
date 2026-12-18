import {
  CHAT_META,
  type ChatMessageOrigin,
  type CreateSessionBody,
  type Session,
} from '@deck/shared';
import { invalid, notFound } from '../../domain/errors.js';
import type { Container } from '../container.js';

const DEPTH = 'agentChatDepth';
const ROOT = 'agentChatRoot';
const MAX_DEPTH = 2;
const MAX_CHILDREN = 10;
const MAX_TITLE = 60;
const SETTINGS = [CHAT_META.model, CHAT_META.mode, CHAT_META.effort, CHAT_META.autoCompact];
type Sessions = Container['sessions'];
type Message = {
  position: number;
  role: 'user' | 'assistant';
  text: string;
  at?: string;
  origin?: ChatMessageOrigin;
};

/** Lets one agent create, message, list, and page through chats in its own profile. */
export function agentChatTools(sessions: Sessions, verify: () => Session) {
  const target = (id: string): Session => {
    const found = sessions.get(id);
    if (!found || found.provider !== verify().provider) throw notFound(`Chat ${id}`);
    if (found.archivedAt) throw invalid(`Chat ${id} is archived`);
    return found;
  };
  const sourceName = (source: Session): string => source.name ?? source.provider;
  const relay = (id: string, text: string, source = verify()) => sessions.sendFromAgent(id, text, {
    sessionId: source.id, name: sourceName(source), calledAt: new Date().toISOString(),
  });

  return {
    createChat: async (instructions: string, title?: string, cwd?: string) => {
      const source = verify();
      const depth = Number(source.meta[DEPTH] ?? 0);
      if (depth >= MAX_DEPTH) throw invalid(`Chats can be nested only ${MAX_DEPTH} levels deep`);
      const root = source.meta[ROOT] ?? source.id;
      const children = sessions.list().filter((chat) => chat.meta[ROOT] === root);
      if (children.length >= MAX_CHILDREN) throw invalid(`An orchestrator can create at most ${MAX_CHILDREN} chats`);
      const meta = Object.fromEntries(SETTINGS.flatMap((key) => source.meta[key] ? [[key, source.meta[key]]] : []));
      const body: CreateSessionBody = {
        provider: source.provider, cwd: cwd ?? source.cwd, useWorktree: false,
        chatId: null, parentId: source.id,
      };
      const created = await sessions.create(body, {
        meta: { ...meta, [DEPTH]: String(depth + 1), [ROOT]: root },
      });
      const cleanTitle = title?.replace(/\s+/g, ' ').trim().slice(0, MAX_TITLE);
      if (cleanTitle) await sessions.rename(created.id, cleanTitle);
      await relay(created.id, instructions, source);
      return { id: created.id, title: cleanTitle || created.name || 'New chat', cwd: created.cwd };
    },
    sendToChat: async (id: string, text: string) => {
      const source = verify();
      target(id);
      if (id === source.id) throw invalid('A chat cannot message itself');
      await relay(id, text, source);
      return { sent: true, id };
    },
    listChats: (offset = 0, limit = 20) => {
      const source = verify();
      const all = sessions.list().filter((chat) =>
        chat.id !== source.id && chat.provider === source.provider && chat.archivedAt === null,
      );
      const chats = all.slice(offset, offset + limit).map(({ id, name, cwd, status, parentId }) => ({
        id, title: name ?? 'New chat', cwd, status, parentId,
      }));
      return { chats, total: all.length, nextOffset: offset + chats.length < all.length ? offset + chats.length : null };
    },
    readChat: async (id: string, before?: number, limit = 5, maxChars = 1500) => {
      target(id);
      const take = Math.min(Math.max(Math.trunc(limit), 1), 20);
      const chars = Math.min(Math.max(Math.trunc(maxChars), 100), 6000);
      const messages: Message[] = [];
      let page = before === undefined ? await sessions.snapshot(id, true) : await sessions.older(id, before);
      let cursor = before;
      while (messages.length < take) {
        const found = page.events.flatMap((event, index): Message[] => {
          const position = page.start + index;
          if (event.t === 'user') return [{
            position, role: 'user', text: event.text, at: event.at,
            ...(event.origin ? { origin: event.origin } : {}),
          }];
          if (event.t === 'text') return [{
            position, role: 'assistant', text: event.text,
            ...(event.at ? { at: event.at } : {}),
          }];
          return [];
        }).filter((message) => cursor === undefined || message.position < cursor);
        messages.unshift(...found);
        if (messages.length >= take || page.start === 0) break;
        cursor = page.start;
        page = await sessions.older(id, cursor);
      }
      const selected = messages.slice(-take);
      const result = selected.map((message) => ({
        ...message,
        text: message.text.length > chars ? `${message.text.slice(0, chars)}… [truncated]` : message.text,
      }));
      const next = selected[0]?.position ?? 0;
      return { id, messages: result, before: next, hasEarlier: page.start > 0 };
    },
  };
}
