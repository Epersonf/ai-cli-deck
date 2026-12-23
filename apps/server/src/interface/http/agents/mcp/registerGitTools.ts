import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { forbidden } from '../../../../domain/errors.js';
import { isSecretPath } from '../../../../domain/agents/isSecretPath.js';
import { runAsync } from '../../../mcp/mcpResult.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { audited } from './audited.js';

const ID = z.string().min(1).max(128).describe('Chat ID, from list_chats');

/** Git state of the folder a chat works in (read only). */
export function registerGitTools(server: McpServer, ctx: AgentMcpContext): void {
  const { deck } = ctx;
  server.registerTool('git_status', {
    description: 'List the files changed in the git repository of a chat\'s folder, with their status.',
    inputSchema: { id: ID },
  }, audited(ctx, 'git_status', ({ id }) => runAsync(() => deck.gitReview.review(id))));
  server.registerTool('git_diff', {
    description: 'Show the uncommitted diff of one file in the git repository of a chat\'s folder. Files that hold secrets are never shown.',
    inputSchema: { id: ID, path: z.string().min(1).max(4000).describe('File path relative to the chat folder, as listed by git_status') },
  }, audited(ctx, 'git_diff', ({ id, path }) => runAsync(async () => {
    if (isSecretPath(path)) throw forbidden('Secret files are never readable by agents');
    return deck.gitReview.diff(id, path);
  })));
}
