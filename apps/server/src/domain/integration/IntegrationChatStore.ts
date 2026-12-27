import type { IntegrationChat, IntegrationMessage } from '@deck/shared';

/** Where integration chats and their messages are kept. */
export interface IntegrationChatStore {
  chats(): IntegrationChat[];
  chat(id: string): IntegrationChat | null;
  messages(chatId: string, from: number, limit: number): IntegrationMessage[];
  /** The names of the clients that ever wrote. */
  senders(): string[];
  save(chat: IntegrationChat): Promise<void>;
  /** Adds a message and drops those before position `oldestKept`. */
  append(chat: IntegrationChat, message: IntegrationMessage, oldestKept: number): Promise<void>;
  remove(id: string): Promise<void>;
}
