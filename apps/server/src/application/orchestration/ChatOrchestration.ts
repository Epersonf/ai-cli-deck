import { CHAT_META, type Session } from '@deck/shared';
import { forbidden, invalid, notFound } from '../../domain/errors.js';
import type { OrchestrationSessions } from './OrchestrationSessions.js';
import { ChatFinder, type ChatList, type ListOptions } from './ChatFinder.js';
import { pageChat, type ChatPage } from './chatPages.js';
import { ORCHESTRATION_LIMITS as LIMITS } from './orchestrationLimits.js';

export interface ChatOrchestrationDeps {
  sessions: OrchestrationSessions;
  label(sessionId: string): string;
  now(): Date;
  /** Milliseconds, for the time limit of a deep search. */
  clock?(): number;
}

/**
 * What an agent may do with the OTHER chats of its own profile (a profile is a separate world:
 * its own login and endpoint): list, read, start, message and archive them.
 */
export class ChatOrchestration {
  private readonly created = new Map<string, number>();
  private readonly finder: ChatFinder;

  constructor(private readonly deps: ChatOrchestrationDeps) {
    this.finder = new ChatFinder(deps);
  }

  list(callerId: string, options: ListOptions = {}): Promise<ChatList> {
    return this.finder.list(this.caller(callerId), options);
  }

  /** The conversation, newest message first, `limit` messages per page, each cut short. */
  async read(
    callerId: string,
    targetId: string,
    before?: number,
    limit?: number,
  ): Promise<ChatPage> {
    this.target(callerId, targetId);
    const size = Math.min(limit ?? LIMITS.pageSize, LIMITS.maxPageSize);
    const events = await this.deps.sessions.snapshotEvents(targetId);
    return pageChat(events, before, size, LIMITS.messageChars);
  }

  /** A new chat of the same profile that starts answering `instructions` at once; by default under the caller in the chat tree. */
  async create(
    callerId: string,
    instructions: string,
    cwd?: string,
    asChild = true,
  ): Promise<{ id: string; at: string }> {
    const { sessions } = this.deps;
    const me = this.caller(callerId);
    const depth = Number(me.meta[CHAT_META.depth] ?? 0);
    if (depth >= LIMITS.maxDepth)
      throw forbidden(`Chats made by chats may go only ${LIMITS.maxDepth} levels deep`);
    const made = this.created.get(callerId) ?? 0;
    if (made >= LIMITS.maxCreated)
      throw forbidden(`This chat already created ${LIMITS.maxCreated} chats`);
    if (instructions.trim() === '') throw invalid('Instructions are empty');
    this.created.set(callerId, made + 1);
    const session = await sessions.create(
      { provider: me.provider, cwd: cwd ?? me.cwd, useWorktree: false, chatId: null },
      { meta: { [CHAT_META.depth]: String(depth + 1) }, ...(asChild && { treeParentId: callerId }) },
    );
    const origin = this.origin(callerId);
    await sessions.sendOrQueue(session.id, instructions, [], false, origin);
    return { id: session.id, at: origin.at };
  }

  /** Joins the chat's turn when it is answering. The message carries who sent it. */
  async send(
    callerId: string,
    targetId: string,
    text: string,
  ): Promise<{ sent: true; at: string }> {
    this.target(callerId, targetId);
    if (text.trim() === '') throw invalid('Message is empty');
    const origin = this.origin(callerId);
    await this.deps.sessions.sendOrQueue(targetId, text, [], false, origin);
    return { sent: true, at: origin.at };
  }

  /**
   * `child`: this chat goes under the other; `parent`: the other goes under this one.
   * No target: this chat is set free from its parent (the relation is ignored).
   */
  async link(
    callerId: string,
    targetId: string | null,
    relation: 'child' | 'parent' = 'child',
  ): Promise<{ id: string; treeParentId: string | null }> {
    if (targetId === null) {
      this.caller(callerId);
      await this.deps.sessions.setTreeParent(callerId, null);
      return { id: callerId, treeParentId: null };
    }
    if (callerId === targetId) throw invalid('A chat cannot be linked to itself');
    this.target(callerId, targetId);
    const [under, over] = relation === 'child' ? [callerId, targetId] : [targetId, callerId];
    await this.deps.sessions.setTreeParent(under, over);
    return { id: under, treeParentId: over };
  }

  /** Never the chat itself, and never one that is answering. */
  async archive(
    callerId: string,
    targetId: string,
    archived = true,
  ): Promise<{ id: string; archived: boolean }> {
    if (callerId === targetId) throw invalid('A chat cannot archive itself');
    this.target(callerId, targetId);
    if (archived && this.deps.sessions.isBusy(targetId))
      throw forbidden('That chat is answering now: wait for it to finish');
    const { id, archivedAt } = await this.deps.sessions.archive(targetId, archived);
    return { id, archived: archivedAt !== null };
  }

  private caller(id: string): Session {
    const session = this.deps.sessions.get(id);
    if (!session) throw notFound(`Chat ${id}`);
    return session;
  }

  private target(callerId: string, targetId: string): Session {
    const me = this.caller(callerId);
    const session = this.deps.sessions.get(targetId);
    if (!session || session.provider !== me.provider) throw notFound(`Chat ${targetId}`);
    return session;
  }

  private origin(callerId: string) {
    return {
      sessionId: callerId,
      name: this.deps.label(callerId),
      at: this.deps.now().toISOString(),
    };
  }
}
