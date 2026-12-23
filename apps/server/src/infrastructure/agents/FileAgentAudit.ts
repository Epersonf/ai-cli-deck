import { appendFileSync, chmodSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import type { AgentAudit } from '../../domain/agents/AgentAudit.js';
import type { AgentAuditEvent } from '../../domain/agents/AgentAuditEvent.js';

/** The audit trail as JSON lines, readable only by the server's user. */
export class FileAgentAudit implements AgentAudit {
  constructor(private readonly path: string, private readonly now: () => Date = () => new Date()) {}

  record(event: Omit<AgentAuditEvent, 'at'>): void {
    mkdirSync(dirname(this.path), { recursive: true });
    appendFileSync(this.path, `${JSON.stringify({ at: this.now().toISOString(), ...event })}\n`, { mode: 0o600 });
    chmodSync(this.path, 0o600);
  }
}
