import type { Session } from '@deck/shared';
import { matchesQuery } from './chatSearch.js';
import { deepSearch, type DeepMatch, type DeepResult } from './deepSearch.js';
import type { OrchestrationSessions } from './OrchestrationSessions.js';
import { ORCHESTRATION_LIMITS as LIMITS } from './orchestrationLimits.js';

export interface ChatSummary {
  id: string;
  name: string;
  cwd: string;
  responding: boolean;
  archived: boolean;
}

export interface ListOptions {
  query?: string;
  limit?: number;
  /** Also look inside the messages of the chats (needs `query`). */
  deep?: boolean;
}

/** A chat whose messages held the words: where, and a piece of it. */
export type DeepFound = ChatSummary & Omit<DeepMatch, 'id'>;

export interface DeepList {
  found: DeepFound[];
  looked: number;
  of: number;
  stoppedBy: DeepResult['stoppedBy'];
  /** How far it looked, e.g. "Olhei 150 de 400 conversas; refine a busca." */
  notice: string;
}

export interface ChatList {
  /** With `deep`, each one is marked `matchedByName`. */
  chats: (ChatSummary & { matchedByName?: boolean })[];
  /** How many chats matched (`chats` holds at most `limit` of them). */
  total: number;
  message: string | null;
  deep: DeepList | null;
}

export interface ChatFinderDeps {
  sessions: OrchestrationSessions;
  label(sessionId: string): string;
  /** Milliseconds, for the time limit of a deep search. */
  clock?(): number;
}

/** Finds chats: the open ones, or by name, first message and folder, or inside their messages. */
export class ChatFinder {
  constructor(private readonly deps: ChatFinderDeps) {}

  /**
   * The other chats of the caller's profile. With `query`, only those whose name, first message or
   * folder contain every word (no accents, any case), archived ones too; without it, the open chats.
   */
  async list(me: Session, options: ListOptions = {}): Promise<ChatList> {
    const { sessions, label } = this.deps;
    const query = options.query?.trim() ?? '';
    const limit = Math.min(options.limit ?? LIMITS.listSize, LIMITS.maxListSize);
    const others = sessions.list().filter((s) => s.id !== me.id && s.provider === me.provider);
    const pool = query === '' ? others.filter((s) => s.archivedAt === null) : others;
    const found: Session[] = [];
    for (const s of pool) {
      const fields = [label(s.id), await sessions.firstRequest(s.id), s.cwd];
      if (query === '' || matchesQuery(fields, query)) found.push(s);
    }
    const named = options.deep ? { matchedByName: true } : {};
    const chats = found.slice(0, limit).map((s) => ({ ...this.summary(s), ...named }));
    const deep =
      options.deep && query !== '' ? await this.deepFind(others, found, query, limit) : null;
    const nothing = found.length === 0 && (deep?.found.length ?? 0) === 0;
    const message = query !== '' && nothing ? `Nenhuma conversa encontrada para "${query}"` : null;
    return { chats, total: found.length, message, deep };
  }

  private summary(s: Session): ChatSummary {
    return {
      id: s.id,
      name: this.deps.label(s.id),
      cwd: s.cwd,
      responding: this.deps.sessions.isBusy(s.id),
      archived: s.archivedAt !== null,
    };
  }

  /** Searches the text of the chats the name search did not already catch. */
  private async deepFind(
    others: readonly Session[],
    byName: readonly Session[],
    query: string,
    limit: number,
  ): Promise<DeepList> {
    const { sessions, clock } = this.deps;
    const named = new Set(byName.map((s) => s.id));
    const rest = others.filter((s) => !named.has(s.id));
    const limits = { maxChats: LIMITS.deepChats, maxMs: LIMITS.deepMs, maxMatches: limit };
    const result = await deepSearch(sessions, rest, query, limits, clock ?? Date.now);
    const found = result.matches.flatMap(({ id, ...hit }) => {
      const session = sessions.get(id);
      return session ? [{ ...this.summary(session), ...hit }] : [];
    });
    const { looked, of, stoppedBy, notice } = result;
    return { found, looked, of, stoppedBy, notice };
  }
}
