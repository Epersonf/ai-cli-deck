import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { run } from './mcpResult.js';

/** Read-only: returns the full instructions of an enabled skill listed in the briefing (the skill diet). */
export function registerSkillTool(server: McpServer, load: (name: string) => unknown): void {
  server.registerTool(
    'load_skill',
    {
      description:
        'Load the full instructions of a skill from the list in your briefing. Call it when the skill applies; follow what it returns.',
      inputSchema: { name: z.string().min(1).describe('Skill name, exactly as listed') },
      annotations: { readOnlyHint: true },
    },
    ({ name }) => run(() => load(name)),
  );
}
