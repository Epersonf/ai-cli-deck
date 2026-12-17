import { forbidden, invalid, notFound } from '../../domain/errors.js';
import { cutText } from '../cutText.js';
import type { OrchestrationSessions } from './OrchestrationSessions.js';
import { ORCHESTRATION_LIMITS } from './orchestrationLimits.js';

export interface ChatWatchDeps {
  sessions: OrchestrationSessions;
  settle: { subscribe(listener: (sessionId: string) => void): () => void };
  label(sessionId: string): string;
  now(): Date;
}

/**
 * "Tell me when that chat is done": once the watched chat settles, the chat that asked gets a
 * message with the end of the last answer (it is reopened if it was idle). Each request works once.
 * Kept in memory: a restart ends the chats being watched anyway.
 */
export class ChatWatch {
  private readonly watchers = new Map<string, Set<string>>();

  constructor(private readonly deps: ChatWatchDeps) {}

  start(): void {
    this.deps.settle.subscribe((id) => void this.fire(id).catch(() => undefined));
  }

  watch(requesterId: string, watchedId: string): { watching: string; pending: number } {
    const { sessions } = this.deps;
    if (requesterId === watchedId) throw invalid('A chat cannot wait for itself');
    const watched = sessions.get(watchedId);
    const requester = sessions.get(requesterId);
    if (!watched || !requester || watched.provider !== requester.provider)
      throw notFound(`Chat ${watchedId}`);
    if (!sessions.isBusy(watchedId)) throw invalid('That chat is not answering now');
    const set = this.watchers.get(watchedId) ?? new Set<string>();
    if (!set.has(requesterId) && this.pendingOf(requesterId) >= ORCHESTRATION_LIMITS.maxWatches)
      throw forbidden(`At most ${ORCHESTRATION_LIMITS.maxWatches} pending requests per chat`);
    this.watchers.set(watchedId, set.add(requesterId));
    return { watching: watchedId, pending: this.pendingOf(requesterId) };
  }

  private pendingOf(requesterId: string): number {
    return [...this.watchers.values()].filter((set) => set.has(requesterId)).length;
  }

  private async fire(watchedId: string): Promise<void> {
    const requesters = this.watchers.get(watchedId);
    if (!requesters) return;
    this.watchers.delete(watchedId);
    const { sessions, label, now } = this.deps;
    const end = cutText(sessions.lastAnswer(watchedId), ORCHESTRATION_LIMITS.snippetChars, 'end');
    const name = label(watchedId);
    const text = `Chat "${name}" (id ${watchedId}) finished. End of its last answer:\n${end || '(no answer)'}`;
    const origin = { sessionId: watchedId, name, at: now().toISOString() };
    for (const requesterId of requesters)
      if (sessions.get(requesterId))
        await sessions.sendOrQueue(requesterId, text, [], false, origin).catch(() => undefined);
  }
}
