import initSqlJs, { type Database } from 'sql.js';
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { McpOAuthRecordSchema, type McpOAuthRecord } from '../../domain/mcpOAuth.js';
import type { McpOAuthStore } from '../../application/McpOAuthStore.js';
import { McpOAuthCipher } from './McpOAuthCipher.js';

export class SqliteMcpOAuthStore implements McpOAuthStore {
  private readonly cache = new Map<string, McpOAuthRecord>();
  private queue: Promise<void> = Promise.resolve();

  private constructor(
    private readonly database: Database,
    private readonly path: string,
    private readonly cipher: McpOAuthCipher,
  ) {
    this.database.run('CREATE TABLE IF NOT EXISTS mcp_oauth (profile TEXT NOT NULL, name TEXT NOT NULL, value BLOB NOT NULL, iv BLOB NOT NULL, tag BLOB NOT NULL, PRIMARY KEY (profile, name))');
    this.restore();
  }

  static async open(path: string, keyPath: string): Promise<SqliteMcpOAuthStore> {
    const SQL = await initSqlJs();
    const cipher = await McpOAuthCipher.open(keyPath);
    const stored = await readFile(path).catch(() => null);
    const database = stored ? new SQL.Database(new Uint8Array(stored)) : new SQL.Database();
    return new SqliteMcpOAuthStore(database, path, cipher);
  }

  read(profile: string, name: string): McpOAuthRecord | null {
    return this.cache.get(`${profile}/${name}`) ?? null;
  }

  async write(record: McpOAuthRecord): Promise<void> {
    const value = this.cipher.seal(JSON.stringify(record));
    this.database.run('INSERT OR REPLACE INTO mcp_oauth VALUES (?, ?, ?, ?, ?)', [record.profile, record.name, value.value, value.iv, value.tag]);
    this.cache.set(`${record.profile}/${record.name}`, record);
    await this.persist();
  }

  async remove(profile: string, name: string): Promise<void> {
    this.database.run('DELETE FROM mcp_oauth WHERE profile = ? AND name = ?', [profile, name]);
    this.cache.delete(`${profile}/${name}`);
    await this.persist();
  }

  all(): McpOAuthRecord[] {
    return [...this.cache.values()];
  }

  private restore(): void {
    const result = this.database.exec('SELECT profile, name, value, iv, tag FROM mcp_oauth')[0];
    for (const row of result?.values ?? []) {
      const profile = String(row[0]);
      const name = String(row[1]);
      const value = this.cipher.openValue(Buffer.from(row[2] as Uint8Array), Buffer.from(row[3] as Uint8Array), Buffer.from(row[4] as Uint8Array));
      this.cache.set(`${profile}/${name}`, McpOAuthRecordSchema.parse(JSON.parse(value)));
    }
  }

  private persist(): Promise<void> {
    const written = this.queue.then(async () => {
      await mkdir(dirname(this.path), { recursive: true });
      await writeFile(this.path, this.database.export(), { mode: 0o600 });
      await chmod(this.path, 0o600);
    });
    this.queue = written.catch(() => undefined);
    return written;
  }
}
