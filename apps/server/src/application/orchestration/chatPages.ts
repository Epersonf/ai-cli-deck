import type { ChatEvent } from '@deck/shared';
import { cutText } from '../cutText.js';

export interface PagedMessage {
  role: 'user' | 'assistant';
  text: string;
  at: string | null;
  /** The chat that sent it, when another chat did. */
  from: string | null;
}

export interface ChatPage {
  /** Newest first. */
  messages: PagedMessage[];
  /** Pass as `before` to read the page before this one; null when this is the start. */
  nextBefore: number | null;
  total: number;
}

function toMessage(event: ChatEvent, cut: number): PagedMessage | null {
  if (event.t === 'user')
    return {
      role: 'user',
      text: cutText(event.text, cut),
      at: event.at,
      from: event.origin?.sessionId ?? null,
    };
  if (event.t === 'text' && event.text.trim() !== '')
    return { role: 'assistant', text: cutText(event.text, cut), at: null, from: null };
  return null;
}

/** The messages of a conversation, oldest first: the numbering of a paged read and of a deep search. */
export function messagesOf(events: readonly ChatEvent[], cut = Infinity): PagedMessage[] {
  return events.map((e) => toMessage(e, cut)).filter((m): m is PagedMessage => m !== null);
}

/**
 * Reads a conversation from the newest message back, `limit` at a time, each message cut to
 * `cut` characters. `before` counts messages from the start (omit it to begin at the newest).
 */
export function pageChat(
  events: readonly ChatEvent[],
  before: number | undefined,
  limit: number,
  cut: number,
): ChatPage {
  const all = messagesOf(events, cut);
  const end = Math.min(Math.max(before ?? all.length, 0), all.length);
  const start = Math.max(0, end - limit);
  return {
    messages: all.slice(start, end).reverse(),
    nextBefore: start > 0 ? start : null,
    total: all.length,
  };
}
