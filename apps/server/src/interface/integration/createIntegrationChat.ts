import { INTEGRATION_AGENT } from '@deck/shared';
import type { IntegrationChats } from '../../application/IntegrationChats.js';

/** Creates an integration chat and answers as `POST /api/chats` does. */
export async function createIntegrationChat(chats: IntegrationChats, title: string) {
  const chat = await chats.create(title);
  return { id: chat.id, agent: INTEGRATION_AGENT, title: chat.title, status: 'idle' as const };
}
