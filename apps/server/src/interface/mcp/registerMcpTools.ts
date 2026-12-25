import { McpServerSchema } from '@deck/shared';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { invalid } from '../../domain/errors.js';
import type { AgentTools } from '../agent/agentTools.js';
import { runAsync } from './mcpResult.js';

/** The profile's custom MCP servers: list them, add one, or load the current ones into this chat. */
export function registerMcpTools(server: McpServer, tools: AgentTools): void {
  server.registerTool(
    'mcp_servers',
    {
      description:
        'Custom MCP servers of this profile. action: list; reload (loads the current servers into THIS chat; call it when the user says they changed one); or add (needs server and reason). add is immediate only when the user\'s latest message contains the URL or the whole command; otherwise the user must approve it in the deck: poll get_request_status.',
      inputSchema: {
        action: z.enum(['list', 'reload', 'add']),
        server: McpServerSchema.optional(),
        reason: z.string().max(500).optional(),
      },
    },
    ({ action, server: added, reason }) =>
      runAsync(async () => {
        if (action === 'reload') return tools.mcpReload();
        if (action === 'list') return tools.mcpList();
        if (!added) throw invalid('add needs a server');
        return tools.mcpAdd(added, reason ?? '');
      }),
  );
}
