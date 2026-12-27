import type { ChatEventName } from '@deck/shared';

/** Something that happened in a chat, as subscribers are told. */
export interface ChatSignal {
  event: ChatEventName;
  chatId: string;
  title: string;
  messageId?: string;
  sender?: string;
  mentions?: string[];
  message?: string;
  error?: string;
}
