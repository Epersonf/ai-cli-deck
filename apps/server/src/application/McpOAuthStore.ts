import type { McpOAuthRecord } from '../domain/mcpOAuth.js';

export interface McpOAuthStore {
  read(profile: string, name: string): McpOAuthRecord | null;
  write(record: McpOAuthRecord): Promise<void>;
  remove(profile: string, name: string): Promise<void>;
  all(): McpOAuthRecord[];
}
