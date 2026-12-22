export interface ResourceAuditEntry {
  at: string;
  actor: 'deck-ui' | 'external-ai-client';
  scope: 'global' | 'chat';
  target: string;
  changed: Record<string, { before: unknown; after: unknown }>;
}
