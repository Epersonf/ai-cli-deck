import { INTEGRATION_AGENT, INTEGRATION_LABEL, type IntegrationChat } from '@deck/shared';

/** An integration chat as the normal chat list shows it. */
export const integrationChatView = (chat: IntegrationChat) => ({
  id: chat.id,
  title: chat.title,
  profile: INTEGRATION_LABEL,
  profileId: INTEGRATION_AGENT,
  agent: INTEGRATION_AGENT,
  cwd: '',
  status: 'idle' as const,
  createdAt: chat.createdAt,
  lastMessageAt: chat.lastMessageAt,
  archived: chat.archivedAt !== null,
  eventCount: chat.messageCount,
});
