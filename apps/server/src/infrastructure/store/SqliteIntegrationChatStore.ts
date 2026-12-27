import {
  IntegrationChatSchema,
  IntegrationMessageSchema,
  type IntegrationChat,
  type IntegrationMessage,
} from '@deck/shared';
import { SqlFile } from './SqlFile.js';
import type { IntegrationChatStore } from '../../domain/integration/IntegrationChatStore.js';

const SCHEMA = `CREATE TABLE IF NOT EXISTS integration_chats (id TEXT PRIMARY KEY, title TEXT NOT NULL, created_at TEXT NOT NULL, last_message_at TEXT, archived_at TEXT, message_count INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS integration_messages (chat_id TEXT NOT NULL, position INTEGER NOT NULL, text TEXT NOT NULL, at TEXT NOT NULL, sender_id TEXT NOT NULL, sender_name TEXT NOT NULL, sender_via TEXT NOT NULL, mentions TEXT NOT NULL, reply TEXT, PRIMARY KEY (chat_id, position)) WITHOUT ROWID;`;
const CHATS = 'SELECT id, title, created_at AS createdAt, last_message_at AS lastMessageAt, archived_at AS archivedAt, message_count AS messageCount FROM integration_chats';

/** Integration chats in SQLite (sql.js), written to disk after every change. */
export class SqliteIntegrationChatStore implements IntegrationChatStore {
  private constructor(private readonly file: SqlFile) {}

  static async open(path: string): Promise<SqliteIntegrationChatStore> {
    return new SqliteIntegrationChatStore(await SqlFile.open(path, SCHEMA));
  }

  chats(): IntegrationChat[] {
    return this.file.rows(`${CHATS} ORDER BY COALESCE(last_message_at, created_at) DESC`, []).map((row) => IntegrationChatSchema.parse(row));
  }

  chat(id: string): IntegrationChat | null {
    const [row] = this.file.rows(`${CHATS} WHERE id = ?`, [id]);
    return row ? IntegrationChatSchema.parse(row) : null;
  }

  messages(chatId: string, from: number, limit: number): IntegrationMessage[] {
    return this.file.rows('SELECT * FROM integration_messages WHERE chat_id = ? AND position >= ? ORDER BY position LIMIT ?', [chatId, from, limit])
      .map(({ position, text, at, sender_id, sender_name, sender_via, mentions, reply }) => IntegrationMessageSchema.parse({
        t: 'user', id: `${chatId}:${String(position)}`, position, text, at, sender: { id: sender_id, name: sender_name, via: sender_via },
        mentions: JSON.parse(String(mentions)) as unknown, replyTo: reply === null ? null : (JSON.parse(String(reply)) as unknown),
      }));
  }

  senders(): string[] {
    return this.file.rows("SELECT DISTINCT sender_name AS name FROM integration_messages WHERE sender_via != 'owner'", []).map((row) => String(row['name']));
  }

  save(chat: IntegrationChat): Promise<void> {
    this.upsert(chat);
    return this.file.save();
  }

  append(chat: IntegrationChat, { position, text, at, sender, mentions, replyTo }: IntegrationMessage, oldestKept: number): Promise<void> {
    this.file.run('INSERT INTO integration_messages VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', [chat.id, position, text, at, sender.id, sender.name, sender.via, JSON.stringify(mentions), replyTo && JSON.stringify(replyTo)]);
    this.file.run('DELETE FROM integration_messages WHERE chat_id = ? AND position < ?', [chat.id, oldestKept]);
    this.upsert(chat);
    return this.file.save();
  }

  remove(id: string): Promise<void> {
    this.file.run('DELETE FROM integration_messages WHERE chat_id = ?', [id]);
    this.file.run('DELETE FROM integration_chats WHERE id = ?', [id]);
    return this.file.save();
  }

  private upsert({ id, title, createdAt, lastMessageAt, archivedAt, messageCount }: IntegrationChat): void {
    this.file.run('INSERT OR REPLACE INTO integration_chats VALUES (?, ?, ?, ?, ?, ?)', [id, title, createdAt, lastMessageAt, archivedAt, messageCount]);
  }
}
