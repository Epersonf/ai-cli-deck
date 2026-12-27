import type { IntegrationChat, IntegrationMessage } from '@deck/shared';

/** Where integration chats and their messages are kept. */
export interface IntegrationChatStore {
  chats(): IntegrationChat[];
  chat(id: string): IntegrationChat | null;
  messages(chatId: string, from: number, limit: number): IntegrationMessage[];
  /** The names of the clients that ever wrote. */
  senders(): string[];
  save(chat: IntegrationChat): Promise<void>;
  append(chat: IntegrationChat, message: IntegrationMessage): Promise<void>;
  remove(id: string): Promise<void>;
}
