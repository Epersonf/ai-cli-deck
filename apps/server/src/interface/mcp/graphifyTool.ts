import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { runAsync } from './mcpResult.js';

/** Lets the agent switch Graphify on after the user said yes. Never allowed in advance: each call asks the user. */
export function registerGraphifyTool(server: McpServer, enable: () => Promise<unknown>): void {
  server.registerTool(
    'enable_graphify',
    {
      description:
        'Turn Graphify on for every chat (installs it if needed). Call only after the user accepted your offer. It applies from the next message.',
      inputSchema: {},
    },
    () => runAsync(enable),
  );
}
