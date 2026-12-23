/** One line of the agent audit trail: who (node id), what happened, and the route for agent actions. */
export interface AgentAuditEvent {
  at: string;
  kind: 'asked' | 'approved' | 'refused' | 'revoked' | 'expired' | 'action' | 'tag-approved' | 'tag-revoked';
  nodeId: string;
  detail: string;
}
