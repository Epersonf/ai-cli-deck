import type { QueuedMessage } from '@deck/shared';
import type { QueueStore } from '../application/QueueStore.js';

export class MemoryQueueStore implements QueueStore {
  readonly saved = new Map<string, QueuedMessage[]>();
  read = (id: string): QueuedMessage[] => this.saved.get(id) ?? [];
  write = (id: string, items: readonly QueuedMessage[]): void => void this.saved.set(id, [...items]);
  remove = (id: string): void => void this.saved.delete(id);
}
