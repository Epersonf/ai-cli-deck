import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { AgentTools } from '../agent/agentTools.js';
import { run, runAsync } from './mcpResult.js';

/** Registers plugin lifecycle operations for agents on every supported CLI. */
export function registerLuaPluginTools(server: McpServer, tools: AgentTools): void {
  server.registerTool('plugin_list', { description: 'List installed Deck Lua plugins and enabled state.', inputSchema: {} }, () => run(() => tools.pluginList()));
  server.registerTool('plugin_install', {
    description: 'Install a Lua plugin. Hooks: onEnable(), onDisable(), onPrompt(text), onResponse(text). Sandbox has no filesystem, network or process access.',
    inputSchema: { id: z.string().regex(/^[a-z][a-z0-9_-]{0,39}$/), source: z.string().min(1).max(64000) },
  }, ({ id, source }) => runAsync(() => tools.pluginInstall(id, source)));
  server.registerTool('plugin_enable', { description: 'Enable an installed Lua plugin and run onEnable.', inputSchema: { id: z.string().min(1) } }, ({ id }) => runAsync(() => tools.pluginEnable(id)));
  server.registerTool('plugin_disable', { description: 'Disable a Lua plugin and run onDisable.', inputSchema: { id: z.string().min(1) } }, ({ id }) => runAsync(() => tools.pluginDisable(id)));
  server.registerTool('plugin_remove', { description: 'Remove an installed Lua plugin and run onDisable if active.', inputSchema: { id: z.string().min(1) } }, ({ id }) => runAsync(() => tools.pluginRemove(id)));
}
