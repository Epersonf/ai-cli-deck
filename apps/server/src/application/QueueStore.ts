import type { QueuedMessage } from '@deck/shared';

/** Where each chat's waiting messages survive a restart. Failing to save must not interrupt the chat. */
export interface QueueStore {
  read(sessionId: string): QueuedMessage[];
  write(sessionId: string, items: readonly QueuedMessage[]): void;
  remove(sessionId: string): void;
}
