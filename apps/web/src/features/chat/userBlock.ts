import type { ChatEvent } from '@deck/shared';
import type { Block } from './blockTypes';

/** The row for a message the person (or another chat) sent. */
export function userBlock(event: Extract<ChatEvent, { t: 'user' }>): Block {
  const { id, text, attachments, origin } = event;
  return { kind: 'user', id, text, attachments, ...(origin && { origin }) };
}
