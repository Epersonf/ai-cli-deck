export interface ExternalExecAuditEntry {
  id: string;
  command: string;
  cwd: string;
  startedAt: string;
  durationMs: number;
  exitCode: number | null;
  timedOut: boolean;
}

export interface ExternalExecAudit {
  append(entry: ExternalExecAuditEntry): Promise<void>;
  list(): Promise<ExternalExecAuditEntry[]>;
}
