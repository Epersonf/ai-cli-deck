import type { ChatEvent } from '@deck/shared';
import { replayPrompt } from './chatRewind.js';

interface Origin {
  from: string;
  cwd: string;
  date: Date;
}

/**
 * The deck keeps every chat itself, so an agent that lost its own saved thread can start a new one that
 * still knows the conversation: `(userId, text)` gives the message with everything before it written out.
 */
export function chatReplay(
  events: () => readonly ChatEvent[],
  origin: Origin,
): (userId: string, text: string) => string {
  return (userId, text) => {
    const all = events();
    const at = all.findIndex((event) => event.t === 'user' && event.id === userId);
    return at < 0 ? text : replayPrompt(all.slice(0, at), text, origin);
  };
}
