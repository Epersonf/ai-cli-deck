import { McpServerSchema } from '@deck/shared';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { notFound } from '../../../../domain/errors.js';
import { runAsync } from '../../../mcp/mcpResult.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { audited } from './audited.js';

/** Integrations with full access add MCP servers to a profile directly, without asking. */
export function registerAddMcpTool(server: McpServer, ctx: AgentMcpContext): void {
  server.registerTool('add_mcp_server', {
    description: 'Add (or replace) a custom MCP server of a profile. It applies to chats started or reloaded afterwards.',
    inputSchema: { profile: z.string().min(1).max(128).describe('Profile ID'), server: McpServerSchema },
  }, audited(ctx, 'add_mcp_server', ({ profile, server: added }) => runAsync(async () => {
    if (!ctx.deck.providers.get(profile)) throw notFound(`Profile ${profile}`);
    return ctx.deck.mcpServers.put(profile, added);
  })));
}
