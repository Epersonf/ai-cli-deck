import type { ChatMessageOrigin } from '@deck/shared';
import type { AgentGrant } from '../../../../domain/agents/AgentGrant.js';

/** Who a message from a paired agent says it is from, as the chat shows it. */
export function agentOrigin(grant: AgentGrant): ChatMessageOrigin {
  return { sessionId: 'ai-client-integration', name: grant.name, calledAt: new Date().toISOString() };
}
