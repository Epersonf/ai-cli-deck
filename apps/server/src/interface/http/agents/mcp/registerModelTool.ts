import { AGENT_EFFORTS } from '@deck/shared';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { notFound } from '../../../../domain/errors.js';
import { runAsync } from '../../../mcp/mcpResult.js';
import type { AgentMcpContext } from './AgentMcpContext.js';
import { audited } from './audited.js';

const CATALOG_WAIT_MS = 8000;

/** Which profiles exist and which models and efforts each offers, so the agent can pick values for create_chat and send_message. */
export function registerModelTool(server: McpServer, ctx: AgentMcpContext): void {
  const { deck } = ctx;
  server.registerTool('list_models', {
    description: 'Without a profile: list the profiles (IDs for create_chat). With a profile: list the models and reasoning efforts it offers, to use as `model` and `effort` in create_chat and send_message.',
    inputSchema: { profile: z.string().min(1).max(100).optional().describe('Profile ID to list the models of; omitted: list the profiles') },
  }, audited(ctx, 'list_models', ({ profile }) => runAsync(async () => {
    if (profile === undefined) return { profiles: deck.providers.list().map((item) => ({ id: item.id, agent: item.agent })) };
    const provider = deck.providers.get(profile);
    if (!provider) throw notFound(`Profile ${profile}`);
    let timer: NodeJS.Timeout | undefined;
    const wait = new Promise<void>((resolve) => { timer = setTimeout(resolve, CATALOG_WAIT_MS); });
    try { await Promise.race([deck.catalog.refresh(profile), wait]); } finally { clearTimeout(timer); }
    return {
      profile, agent: provider.agent,
      defaultModel: deck.models.defaultOf(profile) ?? deck.catalog.current(profile),
      models: deck.catalog.choices(profile),
      efforts: provider.features?.efforts ?? AGENT_EFFORTS[provider.agent] ?? [],
    };
  })));
}
