import type { Session } from '@deck/shared';
import { messagesOf } from './chatPages.js';
import { foldMapped, wordsOf } from './chatSearch.js';
import type { OrchestrationSessions } from './OrchestrationSessions.js';

const EXCERPT_CHARS = 160;
const BEFORE_CHARS = 60;

export interface DeepMatch {
  id: string;
  /** Position of the message, as in a paged read: read around it with `before` = position + 3. */
  position: number;
  role: 'user' | 'assistant';
  excerpt: string;
}

export interface DeepResult {
  matches: DeepMatch[];
  looked: number;
  of: number;
  stoppedBy: 'time' | 'matches' | null;
  notice: string;
}

export interface DeepLimits {
  maxChats: number;
  maxMs: number;
  maxMatches: number;
}

/** About 160 characters of the message around the first word found. */
function excerptOf(text: string, words: readonly string[]): string {
  const { folded, origin } = foldMapped(text);
  const found = words.map((w) => folded.indexOf(w)).filter((i) => i >= 0);
  const at = origin[Math.min(...found)] ?? 0;
  const start = Math.max(0, at - BEFORE_CHARS);
  const end = Math.min(text.length, start + EXCERPT_CHARS);
  const body = text.slice(start, end).replace(/\s+/g, ' ');
  return `${start > 0 ? '…' : ''}${body}${end < text.length ? '…' : ''}`;
}

function noticeOf(looked: number, of: number, stoppedBy: DeepResult['stoppedBy']): string {
  if (looked >= of) return `Olhei todas as ${of} conversas.`;
  const why = stoppedBy === 'time' ? 'o tempo acabou' : 'o limite foi atingido';
  return `Olhei ${looked} de ${of} conversas (${why}); refine a busca.`;
}

/**
 * Looks for the words in the same message of each chat's text (user and assistant), newest chat
 * first, one chat at a time so memory stays small. It stops at a count of chats, of matches, or at
 * a time, and always says how far it got.
 */
export async function deepSearch(
  sessions: OrchestrationSessions,
  candidates: readonly Session[],
  query: string,
  limits: DeepLimits,
  now: () => number,
): Promise<DeepResult> {
  const words = wordsOf(query);
  const ordered = [...candidates].sort((a, b) =>
    (b.lastMessageAt ?? b.createdAt).localeCompare(a.lastMessageAt ?? a.createdAt),
  );
  const startedAt = now();
  const matches: DeepMatch[] = [];
  let looked = 0;
  let stoppedBy: DeepResult['stoppedBy'] = null;
  for (const session of ordered.slice(0, limits.maxChats)) {
    if (now() - startedAt >= limits.maxMs) stoppedBy = 'time';
    else if (matches.length >= limits.maxMatches) stoppedBy = 'matches';
    if (stoppedBy) break;
    const messages = messagesOf(await sessions.snapshotEvents(session.id));
    looked += 1;
    for (let position = messages.length - 1; position >= 0; position -= 1) {
      const message = messages[position];
      const { folded } = foldMapped(message?.text ?? '');
      if (!message || !words.every((word) => folded.includes(word))) continue;
      matches.push({
        id: session.id,
        position,
        role: message.role,
        excerpt: excerptOf(message.text, words),
      });
      break;
    }
  }
  return {
    matches,
    looked,
    of: ordered.length,
    stoppedBy,
    notice: noticeOf(looked, ordered.length, stoppedBy),
  };
}
