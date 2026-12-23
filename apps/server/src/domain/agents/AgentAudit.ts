import type { AgentAuditEvent } from './AgentAuditEvent.js';

/** Where the audit trail goes. */
export interface AgentAudit {
  record(event: Omit<AgentAuditEvent, 'at'>): void;
}
