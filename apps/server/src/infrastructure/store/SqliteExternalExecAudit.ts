import { DatabaseSync } from 'node:sqlite';
import type { ExternalExecAudit, ExternalExecAuditEntry } from '../../application/ExternalExecAudit.js';

export class SqliteExternalExecAudit implements ExternalExecAudit {
  private readonly database: DatabaseSync;

  constructor(path: string) {
    this.database = new DatabaseSync(path);
    this.database.exec('CREATE TABLE IF NOT EXISTS external_exec_audit (id TEXT PRIMARY KEY, command TEXT NOT NULL, cwd TEXT NOT NULL, started_at TEXT NOT NULL, duration_ms INTEGER NOT NULL, exit_code INTEGER, timed_out INTEGER NOT NULL)');
  }

  async append(entry: ExternalExecAuditEntry): Promise<void> {
    this.database.prepare('INSERT INTO external_exec_audit VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(entry.id, entry.command, entry.cwd, entry.startedAt, entry.durationMs, entry.exitCode, entry.timedOut ? 1 : 0);
  }

  async list(): Promise<ExternalExecAuditEntry[]> {
    const rows = this.database.prepare('SELECT id, command, cwd, started_at, duration_ms, exit_code, timed_out FROM external_exec_audit ORDER BY started_at DESC').all();
    return rows.map((row) => ({
      id: String(row['id']), command: String(row['command']), cwd: String(row['cwd']), startedAt: String(row['started_at']),
      durationMs: Number(row['duration_ms']), exitCode: row['exit_code'] === null ? null : Number(row['exit_code']), timedOut: Number(row['timed_out']) === 1,
    }));
  }
}
