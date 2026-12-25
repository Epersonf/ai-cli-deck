import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { run } from '../../../mcp/mcpResult.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { audited } from './audited.js';

/** Recent server errors that explain generic `Request failed` responses. */
export function registerServerLogTool(server: McpServer, ctx: AgentMcpContext): void {
  server.registerTool(
    'get_server_log',
    {
      description: 'Read recent server errors, including details hidden behind generic Request failed responses. This does not return normal request logs.',
      inputSchema: {
        limit: z.number().int().min(1).max(50).optional().describe('Number of recent server errors to return, from 1 to 50; defaults to 20.'),
      },
    },
    audited(ctx, 'get_server_log', ({ limit }) => run(() => ctx.deck.serverErrors.read(limit))),
  );
}
