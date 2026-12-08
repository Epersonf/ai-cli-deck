import type { ChatEvent } from '@deck/shared';
import type { ChatPage } from './ChatPage.js';

/**
 * Which part of a long conversation to show: the newest steps first and, on request, the ones before. A window
 * always begins at the message that opens a turn, so a tool call is never cut from its result.
 */
export class ChatWindow {
  /** `limit`: about how many steps a window holds. */
  constructor(private readonly limit: number) {}

  /** The steps that end just before position `before` (default: the end of `all`). */
  of(all: readonly ChatEvent[], before?: number): ChatPage {
    const end = Math.max(0, Math.min(before ?? all.length, all.length));
    const start = this.turnStart(all, Math.max(0, end - this.limit), end);
    return { events: all.slice(start, end), start };
  }

  /** The first message at or after `from` inside the window (keeps it short); else the one before it. */
  private turnStart(all: readonly ChatEvent[], from: number, end: number): number {
    let at = from;
    while (at > 0 && at < end && all[at]?.t !== 'user') at += 1;
    if (at < end) return at;
    at = from;
    while (at > 0 && all[at]?.t !== 'user') at -= 1;
    return at;
  }
}
