import { describe, expect, it } from 'vitest';
import { createProviderRegistry } from '../infrastructure/providers/registry.js';
import { agentBody, createHarness } from '../testing/harness.js';
import { AgentLauncher } from './AgentLauncher.js';
import type { RunState } from './ChatSettings.js';

const state: RunState = {
  config: { model: null, mode: 'default', effort: null },
  chatId: null,
  fork: false,
  resumeAt: null,
  dropsTurn: null,
};

async function launcherWith(hooks: { toolDiet?: boolean; servers?: Record<string, unknown> }) {
  const h = createHarness();
  const { id } = await h.sessions.create(agentBody());
  const session = h.sessions.get(id);
  if (!session) throw new Error('no session');
  const providers = createProviderRegistry();
  const launcher = new AgentLauncher({
    providers,
    mcpBaseUrl: 'http://127.0.0.1:1/mcp',
    deckUrl: 'http://127.0.0.1:1',
    binDir: null,
    baseEnv: {},
    toolDiet: () => hooks.toolDiet ?? false,
    mcpServers: () => hooks.servers ?? {},
  });
  return { session, launcher, agent: providers.get(session.provider)?.agent };
}

describe('the tool diet and the profile MCP servers', () => {
  it('asks Claude for tool search only when the diet is on', async () => {
    const on = await launcherWith({ toolDiet: true });
    const off = await launcherWith({ toolDiet: false });
    const expected = on.agent === 'claude' ? 'true' : undefined;
    expect(on.launcher.spec(on.session, state).env['ENABLE_TOOL_SEARCH']).toBe(expected);
    expect(off.launcher.spec(off.session, state).env['ENABLE_TOOL_SEARCH']).toBeUndefined();
  });

  it('hands the profile\'s servers to the agent', async () => {
    const servers = { notes: { type: 'http', url: 'https://n.dev/mcp' } };
    const { session, launcher } = await launcherWith({ servers });
    expect(launcher.spec(session, state).mcpServers).toEqual(servers);
  });
});
