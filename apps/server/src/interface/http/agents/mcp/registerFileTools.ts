import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { forbidden } from '../../../../domain/errors.js';
import { isSecretPath } from '../../../../domain/agents/isSecretPath.js';
import { runAsync } from '../../../mcp/mcpResult.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { audited } from './audited.js';

const ID = z.string().min(1).max(128).describe('Chat ID, from list_chats');
const PATH = z.string().max(4000);

/** Reading files of a chat's folder; files that hold secrets are never readable. */
export function registerFileTools(server: McpServer, ctx: AgentMcpContext): void {
  const { deck } = ctx;
  server.registerTool('list_files', {
    description: 'List the files and folders inside a folder of a chat\'s working directory.',
    inputSchema: {
      id: ID,
      path: PATH.optional().describe('Folder relative to the chat folder; omitted: the chat folder itself'),
      hidden: z.boolean().optional().describe('Include hidden entries (names starting with a dot); defaults to false'),
      ignored: z.boolean().optional().describe('Include entries ignored by git; defaults to false'),
    },
  }, audited(ctx, 'list_files', ({ id, path, hidden, ignored }) => runAsync(async () => ({
    entries: await deck.workspace.tree(id, path ?? '', { hidden: hidden === true, ignored: ignored === true }),
  }))));
  server.registerTool('read_file', {
    description: 'Read a text file of a chat\'s working directory. Files that hold secrets (.env, keys, tokens) are refused.',
    inputSchema: { id: ID, path: PATH.min(1).describe('File path relative to the chat folder, as listed by list_files') },
  }, audited(ctx, 'read_file', ({ id, path }) => runAsync(async () => {
    if (isSecretPath(path)) throw forbidden('Secret files are never readable by agents');
    return deck.workspace.read(id, path);
  })));
}
