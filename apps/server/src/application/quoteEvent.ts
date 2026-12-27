import { excerptOf, quoteReply, type ChatEvent } from '@deck/shared';
import { invalid } from '../domain/errors.js';

/** `text` as an answer to one message of an agent's chat, quoted above it so the agent knows which. */
export function quoteEvent(events: readonly ChatEvent[], messageId: string, text: string): string {
  const found = [...events].reverse().find((event) => (event.t === 'user' || event.t === 'text') && event.id === messageId);
  if (!found || (found.t !== 'user' && found.t !== 'text')) throw invalid(`No message ${messageId} in this chat`);
  const author = found.t === 'text' ? 'Assistant' : (found.origin?.name ?? 'User');
  return quoteReply({ author, excerpt: excerptOf(found.text) }, text);
}
