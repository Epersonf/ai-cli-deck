import initSqlJs, { type Database, type SqlValue } from 'sql.js';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import {
  IntegrationChatSchema,
  IntegrationMessageSchema,
  type IntegrationChat,
  type IntegrationMessage,
} from '@deck/shared';
import type { IntegrationChatStore } from '../../domain/integration/IntegrationChatStore.js';

const SCHEMA = `CREATE TABLE IF NOT EXISTS integration_chats (id TEXT PRIMARY KEY, title TEXT NOT NULL, created_at TEXT NOT NULL, last_message_at TEXT, archived_at TEXT, message_count INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS integration_messages (chat_id TEXT NOT NULL, position INTEGER NOT NULL, text TEXT NOT NULL, at TEXT NOT NULL, sender_id TEXT NOT NULL, sender_name TEXT NOT NULL, sender_via TEXT NOT NULL, mentions TEXT NOT NULL, reply TEXT, PRIMARY KEY (chat_id, position)) WITHOUT ROWID;`;
const CHATS = 'SELECT id, title, created_at AS createdAt, last_message_at AS lastMessageAt, archived_at AS archivedAt, message_count AS messageCount FROM integration_chats';

/** Integration chats in SQLite (sql.js), written to disk after every change. */
export class SqliteIntegrationChatStore implements IntegrationChatStore {
  private queue: Promise<void> = Promise.resolve();

  private constructor(private readonly database: Database, private readonly path: string) {
    this.database.run(SCHEMA);
  }

  static async open(path: string): Promise<SqliteIntegrationChatStore> {
    const SQL = await initSqlJs();
    const stored = await readFile(path).catch(() => null);
    return new SqliteIntegrationChatStore(stored ? new SQL.Database(new Uint8Array(stored)) : new SQL.Database(), path);
  }

  chats(): IntegrationChat[] {
    return this.rows(`${CHATS} ORDER BY COALESCE(last_message_at, created_at) DESC`, []).map((row) => IntegrationChatSchema.parse(row));
  }

  chat(id: string): IntegrationChat | null {
    const [row] = this.rows(`${CHATS} WHERE id = ?`, [id]);
    return row ? IntegrationChatSchema.parse(row) : null;
  }

  messages(chatId: string, from: number, limit: number): IntegrationMessage[] {
    return this.rows('SELECT * FROM integration_messages WHERE chat_id = ? AND position >= ? ORDER BY position LIMIT ?', [chatId, from, limit])
      .map(({ position, text, at, sender_id, sender_name, sender_via, mentions, reply }) => IntegrationMessageSchema.parse({
        t: 'user', id: `${chatId}:${String(position)}`, position, text, at, sender: { id: sender_id, name: sender_name, via: sender_via },
        mentions: JSON.parse(String(mentions)) as unknown, replyTo: reply === null ? null : (JSON.parse(String(reply)) as unknown),
      }));
  }

  senders(): string[] {
    return this.rows("SELECT DISTINCT sender_name AS name FROM integration_messages WHERE sender_via != 'owner'", []).map((row) => String(row['name']));
  }

  save(chat: IntegrationChat): Promise<void> {
    this.upsert(chat);
    return this.persist();
  }

  append(chat: IntegrationChat, { position, text, at, sender, mentions, replyTo }: IntegrationMessage): Promise<void> {
    this.database.run('INSERT INTO integration_messages VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', [chat.id, position, text, at, sender.id, sender.name, sender.via, JSON.stringify(mentions), replyTo && JSON.stringify(replyTo)]);
    this.upsert(chat);
    return this.persist();
  }

  remove(id: string): Promise<void> {
    this.database.run('DELETE FROM integration_messages WHERE chat_id = ?', [id]);
    this.database.run('DELETE FROM integration_chats WHERE id = ?', [id]);
    return this.persist();
  }

  private upsert({ id, title, createdAt, lastMessageAt, archivedAt, messageCount }: IntegrationChat): void {
    this.database.run('INSERT OR REPLACE INTO integration_chats VALUES (?, ?, ?, ?, ?, ?)', [id, title, createdAt, lastMessageAt, archivedAt, messageCount]);
  }

  private rows(sql: string, params: SqlValue[]): Record<string, SqlValue>[] {
    const statement = this.database.prepare(sql, params);
    const rows: Record<string, SqlValue>[] = [];
    while (statement.step()) rows.push(statement.getAsObject());
    statement.free();
    return rows;
  }

  private persist(): Promise<void> {
    const written = this.queue.then(async () => {
      await mkdir(dirname(this.path), { recursive: true });
      await writeFile(`${this.path}.tmp`, this.database.export(), { mode: 0o600 });
      await rename(`${this.path}.tmp`, this.path);
    });
    this.queue = written.catch(() => undefined);
    return written;
  }
}
