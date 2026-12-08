import type { ChatEvent } from '@deck/shared';

/** A run of consecutive steps of a conversation and the place where it begins in the whole of it. */
export interface ChatPage {
  events: ChatEvent[];
  /** Position of the first step; 0 when nothing older is left to show. */
  start: number;
}
