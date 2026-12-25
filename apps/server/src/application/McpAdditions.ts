import type { McpServer } from '@deck/shared';
import { notFound } from '../domain/errors.js';
import type { McpServers } from './McpServers.js';
import type { SessionManager } from './SessionManager.js';

/** Adds a server to a chat's profile and loads it into that chat at once. */
export class McpAdditions {
  constructor(
    private readonly servers: McpServers,
    private readonly sessions: Pick<SessionManager, 'get' | 'reloadMcp'>,
  ) {}

  async add(sessionId: string, server: McpServer): Promise<void> {
    const session = this.sessions.get(sessionId);
    if (!session) throw notFound(`Session ${sessionId}`);
    await this.servers.put(session.provider, server);
    // A chat whose agent cannot reload gets the server the next time it starts.
    await this.sessions.reloadMcp(sessionId, this.servers.sdk(session.provider)).catch(() => undefined);
  }
}
