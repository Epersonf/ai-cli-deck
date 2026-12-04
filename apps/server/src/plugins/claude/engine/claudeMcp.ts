import type { McpReloadResult } from '@deck/shared';
import type { QueryLike } from './claudeDriver.js';

/**
 * Makes a running chat use these MCP servers (next to the deck's own). A chat that has not started yet
 * has nothing to change: its first message starts with the profile's current servers anyway.
 */
export async function reloadClaudeMcp(
  query: QueryLike | null,
  servers: Record<string, unknown>,
  deckUrl: string,
): Promise<McpReloadResult> {
  if (!query) return { added: [], removed: [], errors: {} };
  return query.setMcpServers({ ...servers, deck: { type: 'http', url: deckUrl } });
}
