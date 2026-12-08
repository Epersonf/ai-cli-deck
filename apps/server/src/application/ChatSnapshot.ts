import type { ChatConfig, ChatPartial } from '@deck/shared';
import type { ChatPage } from '../domain/ChatPage.js';

/** What a device that connects is shown: the conversation (all of it or its newest page) and how it stands. */
export interface ChatSnapshot extends ChatPage {
  busy: boolean;
  partials: ChatPartial[];
  config: ChatConfig;
}
