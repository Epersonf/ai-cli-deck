/* eslint-disable max-lines -- Existing chat orchestration stays in this module. */
import {
  AGENT_EFFORTS,
  AGENT_MODES,
  CHAT_META,
  type ChatMessageOrigin,
  type CreateSessionBody,
  type Session,
} from '@deck/shared';
import { invalid, notFound } from '../../domain/errors.js';
import { toConfigPatch, type ChatParams } from '../../application/chatParams.js';
import type { Container } from '../container.js';
import { agentRoutineTools } from './agentRoutineTools.js';

const DEPTH = 'agentChatDepth';
const ROOT = 'agentChatRoot';
const MAX_DEPTH = 2;
const MAX_CHILDREN = 10;
const MAX_TITLE = 60;
const SETTINGS = [CHAT_META.model, CHAT_META.mode, CHAT_META.effort, CHAT_META.autoCompact];
type Sessions = Container['sessions'];
type Providers = Container['providers'];
type Message = {
  position: number;
  role: 'user' | 'assistant';
  text: string;
  at?: string;
  origin?: ChatMessageOrigin;
};

/** Lets one agent create, message, list, and page through chats across profiles. */
export function agentChatTools(
  sessions: Sessions,
  providers: Providers,
  verify: () => Session,
  originName?: string,
  catalog: Container['catalog'] = { refresh: async () => undefined, current: () => null, choices: () => [] } as never,
  models: Container['models'] = { defaultOf: () => null } as never,
  routines?: Container['routines'],
) {
  const profile = (id: string) => {
    const found = providers.get(id);
    if (!found) throw notFound(`Profile ${id}`);
    return found;
  };
  const target = (id: string, includeArchived = false): Session => {
    const found = sessions.get(id);
    if (!found || !providers.get(found.provider)) throw notFound(`Chat ${id}`);
    if (found.archivedAt && !includeArchived) throw invalid(`Chat ${id} is archived`);
    return found;
  };
  const sourceName = (source: Session): string => originName ?? source.name ?? source.provider;
  const view = (chat: Session) => ({
    id: chat.id,
    title: chat.name ?? 'New chat',
    cwd: chat.cwd,
    status: chat.status,
    parentId: chat.parentId,
    profileId: chat.provider,
    profile: profile(chat.provider).label,
  });
  const relay = (id: string, text: string, source = verify()) =>
    sessions.sendFromAgent(id, text, {
      sessionId: source.id,
      name: sourceName(source),
      calledAt: new Date().toISOString(),
    });

  return {
    ...agentRoutineTools(routines, verify().id),
    listProfiles: () => providers.list().map(({ id, label }) => ({ id, label })),
    profileUsage: (profileId = verify().provider, refresh = false) => {
      profile(profileId);
      return sessions.profileUsage(profileId, refresh);
    },
    createChat: async (instructions: string, title?: string, cwd?: string, profileId?: string) => {
      const source = verify();
      const targetProfile = profile(profileId ?? source.provider);
      const sameProfile = targetProfile.id === source.provider;
      const depth = Number(source.meta[DEPTH] ?? 0);
      if (depth >= MAX_DEPTH) throw invalid(`Chats can be nested only ${MAX_DEPTH} levels deep`);
      const root = source.meta[ROOT] ?? source.id;
      const children = sessions.list().filter((chat) => chat.meta[ROOT] === root);
      if (children.length >= MAX_CHILDREN)
        throw invalid(`An orchestrator can create at most ${MAX_CHILDREN} chats`);
      const meta = Object.fromEntries(
        SETTINGS.flatMap((key) =>
          sameProfile && source.meta[key] ? [[key, source.meta[key]]] : [],
        ),
      );
      const body: CreateSessionBody = {
        provider: targetProfile.id,
        cwd: cwd ?? source.cwd,
        useWorktree: false,
        chatId: null,
        parentId: sameProfile ? source.id : null,
      };
      const created = await sessions.create(body, {
        meta: { ...meta, [DEPTH]: String(depth + 1), [ROOT]: root },
        ...(!sameProfile ? { treeParentId: source.id } : {}),
      });
      const cleanTitle = title?.replace(/\s+/g, ' ').trim().slice(0, MAX_TITLE);
      if (cleanTitle) await sessions.rename(created.id, cleanTitle);
      await relay(created.id, instructions, source);
      return {
        id: created.id,
        title: cleanTitle || created.name || 'New chat',
        cwd: created.cwd,
        profileId: targetProfile.id,
        profile: targetProfile.label,
      };
    },
    listModels: async (profileId = verify().provider) => {
      const found = profile(profileId);
      await Promise.race([catalog.refresh(profileId), new Promise((r) => setTimeout(r, 8000))]);
      return {
        profile: profileId,
        agent: found.agent,
        defaultModel: models.defaultOf(profileId) ?? catalog.current(profileId),
        models: catalog.choices(profileId),
        efforts: found.features?.efforts ?? AGENT_EFFORTS[found.agent] ?? [],
        modes: found.features?.modes ?? AGENT_MODES[found.agent] ?? [],
      };
    },
    getChatConfig: (id: string) => {
      target(id);
      return sessions.config(id);
    },
    configureChat: (id: string, params: ChatParams) => {
      target(id);
      const patch = toConfigPatch(params);
      if (Object.keys(patch).length === 0) throw invalid('Set at least one of model, mode, effort, autoCompact');
      sessions.configure(id, patch);
      return sessions.config(id);
    },
    sendToChat: async (id: string, text: string, config?: ChatParams) => {
      const source = verify();
      target(id);
      if (id === source.id) throw invalid('A chat cannot message itself');
      if (config) sessions.configure(id, toConfigPatch(config));
      await relay(id, text, source);
      return { sent: true, id };
    },
    stopChat: (id: string) => {
      const source = verify();
      target(id);
      if (id === source.id) throw invalid('A chat cannot stop itself through remote chat controls');
      sessions.interrupt(id);
      return { id, stopped: true };
    },
    deleteChat: async (id: string) => {
      const source = verify();
      target(id, true);
      if (id === source.id) throw invalid('A chat cannot manage itself');
      await sessions.remove(id);
      return { id, deleted: true };
    },
    archiveChat: async (id: string, archived: boolean) => {
      const source = verify();
      target(id, true);
      if (id === source.id) throw invalid('A chat cannot manage itself');
      const updated = await sessions.archive(id, archived);
      return { id, archived: updated.archivedAt !== null, archivedAt: updated.archivedAt };
    },
    searchChats: (query: string, limit = 30, profileId?: string, includeArchived = false) => {
      const source = verify();
      if (profileId) profile(profileId);
      const terms = query.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim().split(/\s+/).filter(Boolean);
      const matches = sessions.list()
        .filter((chat) => chat.id !== source.id && (!profileId || chat.provider === profileId) && (includeArchived || chat.archivedAt === null))
        .map(view)
        .filter((chat) => {
          const haystack = `${chat.title} ${chat.cwd} ${chat.profile} ${chat.profileId}`.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
          return terms.length > 0 && terms.every((term) => haystack.includes(term));
        });
      return { query, chats: matches.slice(0, limit), total: matches.length };
    },
    listChats: (offset = 0, limit = 20, profileId?: string, includeArchived = false) => {
      const source = verify();
      if (profileId) profile(profileId);
      const all = sessions
        .list()
        .filter(
          (chat) =>
            chat.id !== source.id &&
            (!profileId || chat.provider === profileId) &&
            (includeArchived || chat.archivedAt === null),
        );
      const chats = all
        .slice(offset, offset + limit)
        .map(view);
      return {
        chats,
        total: all.length,
        nextOffset: offset + chats.length < all.length ? offset + chats.length : null,
      };
    },
    readChat: async (id: string, before?: number, limit = 5, maxChars = 1500) => {
      const chat = target(id, true);
      const take = Math.min(Math.max(Math.trunc(limit), 1), 20);
      const chars = Math.min(Math.max(Math.trunc(maxChars), 100), 6000);
      const messages: Message[] = [];
      let page =
        before === undefined ? await sessions.snapshot(id, true) : await sessions.older(id, before);
      let cursor = before;
      while (messages.length < take) {
        const found = page.events
          .flatMap((event, index): Message[] => {
            const position = page.start + index;
            if (event.t === 'user')
              return [
                {
                  position,
                  role: 'user',
                  text: event.text,
                  at: event.at,
                  ...(event.origin ? { origin: event.origin } : {}),
                },
              ];
            if (event.t === 'text')
              return [
                {
                  position,
                  role: 'assistant',
                  text: event.text,
                  ...(event.at ? { at: event.at } : {}),
                },
              ];
            return [];
          })
          .filter((message) => cursor === undefined || message.position < cursor);
        messages.unshift(...found);
        if (messages.length >= take || page.start === 0) break;
        cursor = page.start;
        page = await sessions.older(id, cursor);
      }
      const selected = messages.slice(-take);
      const result = selected.map((message) => ({
        ...message,
        text:
          message.text.length > chars
            ? `${message.text.slice(0, chars)}… [truncated]`
            : message.text,
      }));
      const next = selected[0]?.position ?? 0;
      return {
        id,
        profileId: chat.provider,
        profile: profile(chat.provider).label,
        messages: result,
        before: next,
        hasEarlier: page.start > 0,
      };
    },
  };
}
