import type { ChatUsage } from './ChatUsage.js';

/** Where the gate learns what each chat really consumes. */
export interface ChatUsageSource {
  latest(chatId: string): ChatUsage | null;
}
