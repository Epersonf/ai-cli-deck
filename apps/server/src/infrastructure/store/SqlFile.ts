import initSqlJs, { type Database, type SqlValue } from 'sql.js';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

/** A SQLite database (sql.js) kept in one file, written whole and atomically on `save`. */
export class SqlFile {
  private queue: Promise<void> = Promise.resolve();

  private constructor(private readonly database: Database, private readonly path: string) {}

  static async open(path: string, schema: string): Promise<SqlFile> {
    const SQL = await initSqlJs();
    const stored = await readFile(path).catch(() => null);
    const database = stored ? new SQL.Database(new Uint8Array(stored)) : new SQL.Database();
    database.run(schema);
    return new SqlFile(database, path);
  }

  run(sql: string, params: SqlValue[]): void {
    this.database.run(sql, params);
  }

  rows(sql: string, params: SqlValue[] = []): Record<string, SqlValue>[] {
    const statement = this.database.prepare(sql, params);
    const rows: Record<string, SqlValue>[] = [];
    while (statement.step()) rows.push(statement.getAsObject());
    statement.free();
    return rows;
  }

  save(): Promise<void> {
    const written = this.queue.then(async () => {
      await mkdir(dirname(this.path), { recursive: true });
      await writeFile(`${this.path}.tmp`, this.database.export(), { mode: 0o600 });
      await rename(`${this.path}.tmp`, this.path);
    });
    this.queue = written.catch(() => undefined);
    return written;
  }
}
