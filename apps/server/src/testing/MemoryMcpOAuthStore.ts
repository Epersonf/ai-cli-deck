import type { McpOAuthRecord } from '../domain/mcpOAuth.js';
import type { McpOAuthStore } from '../application/McpOAuthStore.js';

export class MemoryMcpOAuthStore implements McpOAuthStore {
  readonly records = new Map<string, McpOAuthRecord>();

  read(profile: string, name: string): McpOAuthRecord | null {
    return this.records.get(`${profile}/${name}`) ?? null;
  }

  write(record: McpOAuthRecord): Promise<void> {
    this.records.set(`${record.profile}/${record.name}`, record);
    return Promise.resolve();
  }

  remove(profile: string, name: string): Promise<void> {
    this.records.delete(`${profile}/${name}`);
    return Promise.resolve();
  }

  all(): McpOAuthRecord[] {
    return [...this.records.values()];
  }
}
