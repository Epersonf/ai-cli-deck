import type { Subscription } from '../../domain/subscription/Subscription.js';
import type { SubscriptionStore } from '../../domain/subscription/SubscriptionStore.js';
import { McpOAuthCipher } from './McpOAuthCipher.js';
import { SqlFile } from './SqlFile.js';

const SCHEMA = `CREATE TABLE IF NOT EXISTS subscriptions (id TEXT PRIMARY KEY, event TEXT NOT NULL, value BLOB NOT NULL, iv BLOB NOT NULL, tag BLOB NOT NULL);
CREATE INDEX IF NOT EXISTS subscriptions_event ON subscriptions (event);`;

/** Subscriptions in SQLite, each sealed as a whole: an address, a header or a command may hold a token. */
export class SqliteSubscriptionStore implements SubscriptionStore {
  private constructor(
    private readonly file: SqlFile,
    private readonly cipher: McpOAuthCipher,
    private readonly cache: Map<string, Subscription>,
  ) {}

  static async open(path: string, keyPath: string): Promise<SqliteSubscriptionStore> {
    const file = await SqlFile.open(path, SCHEMA);
    const cipher = await McpOAuthCipher.open(keyPath);
    const saved = file.rows('SELECT value, iv, tag FROM subscriptions').map(({ value, iv, tag }) =>
      JSON.parse(cipher.openValue(Buffer.from(value as Uint8Array), Buffer.from(iv as Uint8Array), Buffer.from(tag as Uint8Array))) as Subscription);
    return new SqliteSubscriptionStore(file, cipher, new Map(saved.map((subscription) => [subscription.id, subscription])));
  }

  list(): Subscription[] {
    return [...this.cache.values()];
  }

  save(subscription: Subscription): Promise<void> {
    const { value, iv, tag } = this.cipher.seal(JSON.stringify(subscription));
    this.file.run('INSERT OR REPLACE INTO subscriptions VALUES (?, ?, ?, ?, ?)', [subscription.id, subscription.event, value, iv, tag]);
    this.cache.set(subscription.id, subscription);
    return this.file.save();
  }

  remove(id: string): Promise<void> {
    this.file.run('DELETE FROM subscriptions WHERE id = ?', [id]);
    this.cache.delete(id);
    return this.file.save();
  }
}
