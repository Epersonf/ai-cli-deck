import initSqlJs, { type Database } from 'sql.js';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { ExternalExecAudit, ExternalExecAuditEntry } from '../../application/ExternalExecAudit.js';

export class SqliteExternalExecAudit implements ExternalExecAudit {
  private constructor(private readonly database: Database, private readonly path: string) {
    this.database.run('CREATE TABLE IF NOT EXISTS external_exec_audit (id TEXT PRIMARY KEY, command TEXT NOT NULL, cwd TEXT NOT NULL, started_at TEXT NOT NULL, duration_ms INTEGER NOT NULL, exit_code INTEGER, timed_out INTEGER NOT NULL)');
  }

  static async open(path: string): Promise<SqliteExternalExecAudit> {
    const SQL = await initSqlJs();
    const stored = await readFile(path).catch(() => null);
    return new SqliteExternalExecAudit(stored ? new SQL.Database(new Uint8Array(stored)) : new SQL.Database(), path);
  }

  async append(entry: ExternalExecAuditEntry): Promise<void> {
    this.database.run('INSERT INTO external_exec_audit VALUES (?, ?, ?, ?, ?, ?, ?)', [entry.id, entry.command, entry.cwd, entry.startedAt, entry.durationMs, entry.exitCode, entry.timedOut ? 1 : 0]);
    await this.persist();
  }

  async list(): Promise<ExternalExecAuditEntry[]> {
    const result = this.database.exec('SELECT id, command, cwd, started_at, duration_ms, exit_code, timed_out FROM external_exec_audit ORDER BY started_at DESC')[0];
    return (result?.values ?? []).map((row) => ({ id: String(row[0]), command: String(row[1]), cwd: String(row[2]), startedAt: String(row[3]), durationMs: Number(row[4]), exitCode: row[5] === null ? null : Number(row[5]), timedOut: Number(row[6]) === 1 }));
  }

  private async persist(): Promise<void> {
    await mkdir(dirname(this.path), { recursive: true });
    await writeFile(this.path, this.database.export(), { mode: 0o600 });
  }
}
