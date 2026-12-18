import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { AgentTools } from '../agent/agentTools.js';
import { runAsync } from './mcpResult.js';

const destination = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('browser'), target: z.string().min(1).max(300) }),
  z.object({
    kind: z.literal('command'),
    command: z.string().min(1).max(8000),
    envName: z.string().min(1).max(80),
  }),
  z.object({
    kind: z.literal('dotenv'),
    path: z.string().min(1).max(1000),
    key: z.string().min(1).max(100),
  }),
]);

/** Registers the generic private input flow and its restricted delivery destinations. */
export function registerSecretTool(server: McpServer, tools: AgentTools): void {
  server.registerTool(
    'request_secret',
    {
      description:
        'Ask the user for sensitive input. The value is sent directly to the selected browser field, shell command environment variable, or .env file and never returned in the tool result or chat. The private dialog shows the destination; expand command details to review the exact command.',
      inputSchema: {
        prompt: z.string().min(1).max(200),
        destination,
      },
    },
    ({ prompt, destination: target }) => runAsync(() => tools.requestSecret(prompt, target)),
  );
}
