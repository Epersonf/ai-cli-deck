/* eslint-disable max-lines -- Existing session MCP integration suite stays together. */
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LuaPlugins } from '../../application/LuaPlugins.js';
import { LuaScriptSandbox } from '../../infrastructure/plugins/LuaScriptSandbox.js';
import { FileLuaPluginStore } from '../../infrastructure/plugins/FileLuaPluginStore.js';
import { McpServers } from '../../application/McpServers.js';
import { ApprovalService } from '../../application/ApprovalService.js';
import { BrowserService } from '../../application/BrowserService.js';
import { SecretBroker } from '../../application/SecretBroker.js';
import { FakeBrowserEngine } from '../../testing/fakeBrowser.js';
import { applyMemoryRequest } from '../../application/memoryApply.js';
import { memoryAccess } from '../../testing/memoryKit.js';
import { createHarness, agentBody } from '../../testing/harness.js';
import { createAgentTools } from '../agent/agentTools.js';
import { buildMcpServer } from './mcpServer.js';
import { createMachine } from '../../infrastructure/machine/machineWiring.js';
import { SecretEnvWriter } from '../../infrastructure/machine/SecretEnvWriter.js';
import { ThermalExecutionGate } from '../../application/ThermalExecutionGate.js';
import { createRoutineKit } from '../../testing/routineKit.js';

async function connect(graphify = false, routinesEnabled = false, provider: 'claude' | 'codex' = 'claude') {
  const h = createHarness();
  const session = await h.sessions.create({ ...agentBody('/work', true), provider });
  const routineKit = routinesEnabled ? createRoutineKit([session.id]) : null;
  const approvals = new ApprovalService({
    sessions: h.sessions,
    worktrees: { add: () => Promise.reject(new Error('git must not run')) },
    system: h.system,
    bus: h.bus,
    memory: { apply: (r) => applyMemoryRequest(h.memory, r) },
  });
  const tools = createAgentTools(
    {
      sessions: h.sessions,
      providers: h.providers,
      phone: null,
      tasks: h.tasks,
      approvals,
      memoryAccess: memoryAccess(h.memory, {
        approvals,
        providers: h.providers,
        sessions: h.sessions,
      }),
      browser: new BrowserService(new FakeBrowserEngine()),
      secretBroker: new SecretBroker(h.bus),
      secretEnv: new SecretEnvWriter(),
      machine: createMachine({ defaultCwd: '/work' }),
      mcpServers: new McpServers(mkdtempSync(join(tmpdir(), 'mcp-'))),
      luaPlugins: new LuaPlugins(
        new FileLuaPluginStore(mkdtempSync(join(tmpdir(), 'mcp-lua-'))),
        new LuaScriptSandbox(),
      ),
      ...(routineKit ? { routines: routineKit.service } : {}),
    },
    session.id,
  );
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  const overload = new ThermalExecutionGate(10, null, undefined, () => 4 * 1024 * 1024 * 1024);
  await buildMcpServer(
    tools,
    null,
    false,
    graphify ? () => Promise.resolve({ note: 'applies from the next message' }) : null,
    { gate: overload, chatId: session.id },
  ).connect(serverSide);
  const client = new Client({ name: 'test', version: '0' });
  await client.connect(clientSide);
  return Object.assign(client, { sessionId: session.id });
}

const textOf = (result: unknown): string =>
  (result as { content: Array<{ text: string }> }).content[0]?.text ?? '';

describe('MCP server', () => {
  it.each(['claude', 'codex'] as const)('offers routine tools to %s chat agents and defaults creation to the calling chat', async (provider) => {
    const client = await connect(false, true, provider);
    expect((await client.listTools()).tools.map(({ name }) => name)).toEqual(expect.arrayContaining(['create_routine', 'list_routines', 'delete_routine', 'run_routine']));
    const created = JSON.parse(textOf(await client.callTool({
      name: 'create_routine',
      arguments: { cron: '0 9 * * *', message: 'check' },
    }))) as { id: string; chatId: string };
    expect(created.chatId).toBe(client.sessionId);
    const result = JSON.parse(textOf(await client.callTool({ name: 'run_routine', arguments: { id: created.id } }))) as { outcome: string; note: string };
    expect(result).toMatchObject({ outcome: 'sent', note: expect.stringContaining('queued') });
  });

  it('exposes the generic secret tool and session tools', async () => {
    const client = await connect();
    const names = (await client.listTools()).tools.map((t) => t.name).sort();
    expect(names).toEqual([
      'archive_chat',
      'browser_click',
      'browser_fill',
      'browser_navigate',
      'browser_press',
      'browser_screenshot',
      'browser_scroll',
      'browser_snapshot',
      'browser_type',
      'configure_chat',
      'create_chat',
      'delete_chat',
      'get_chat_config',
      'get_request_status',
      'list_chats',
      'list_models',
      'list_profiles',
      'list_sessions',
      'mcp_servers',
      'memory',
      'phone_audit',
      'phone_update',
      'plugin_disable',
      'plugin_enable',
      'plugin_install',
      'plugin_list',
      'plugin_remove',
      'profile_usage',
      'propose_folder',
      'propose_worktree',
      'read_chat',
      'request_secret',
      'resource_audit',
      'resource_schedulers',
      'resource_status',
      'search_chats',
      'send_to_chat',
      'session_meta',
      'session_title',
      'set_chat_resource_limits',
      'set_resource_limits',
      'stop_chat',
      'task',
    ]);
  });

  it('exposes the round-robin queue and safe overload setters over MCP', async () => {
    const client = await connect();
    const before = JSON.parse(textOf(await client.callTool({ name: 'resource_status', arguments: {} }))) as { settings: { maxConcurrentChats: number } };
    expect(before.settings.maxConcurrentChats).toBe(10);
    const updated = JSON.parse(textOf(await client.callTool({ name: 'set_resource_limits', arguments: { maxConcurrentChats: 12 } }))) as { settings: { maxConcurrentChats: number } };
    expect(updated.settings.maxConcurrentChats).toBe(12);
    await client.callTool({ name: 'set_chat_resource_limits', arguments: { maxConcurrentTurns: 2 } });
    const audit = JSON.parse(textOf(await client.callTool({ name: 'resource_audit', arguments: {} }))) as Array<{ actor: string; scope: string }>;
    expect(audit).toMatchObject([{ actor: 'external-ai-client', scope: 'global' }, { actor: 'external-ai-client', scope: 'chat' }]);
  });

  it('archives, restores, and deletes chats without an approval step', async () => {
    const client = await connect();
    const created = JSON.parse(
      textOf(
        await client.callTool({ name: 'create_chat', arguments: { instructions: 'Review this' } }),
      ),
    ) as { id: string };
    const archived = JSON.parse(
      textOf(
        await client.callTool({
          name: 'archive_chat',
          arguments: { id: created.id, archived: true },
        }),
      ),
    ) as { archived: boolean };
    expect(archived.archived).toBe(true);
    const restored = JSON.parse(
      textOf(
        await client.callTool({
          name: 'archive_chat',
          arguments: { id: created.id, archived: false },
        }),
      ),
    ) as { archived: boolean };
    expect(restored.archived).toBe(false);
    expect(
      JSON.parse(
        textOf(await client.callTool({ name: 'delete_chat', arguments: { id: created.id } })),
      ),
    ).toMatchObject({ id: created.id, deleted: true });
  });

  it('offers load_skill only when a skill loader is available', async () => {
    const names = async (graphify: boolean) =>
      (await (await connect(graphify)).listTools()).tools.map((t) => t.name);
    expect(await names(false)).not.toContain('load_skill');
    expect(await names(true)).toContain('load_skill');
  });

  it('load_skill returns the requested skill contents', async () => {
    const client = await connect(true);
    const reply = await client.callTool({ name: 'load_skill', arguments: { name: 'graphify' } });
    expect(textOf(reply)).toContain('next message');
  });

  it('drives the browser through the same page the user sees', async () => {
    const client = await connect();
    await client.callTool({ name: 'browser_navigate', arguments: { url: '3000' } });
    const snapshot = await client.callTool({ name: 'browser_snapshot', arguments: {} });
    expect(textOf(snapshot)).toContain('Hello');
    const shot = await client.callTool({ name: 'browser_screenshot', arguments: {} });
    expect((shot as { content: Array<{ type: string }> }).content[0]?.type).toBe('image');
  });

  it('proposes a worktree, then reports it as pending', async () => {
    const client = await connect();
    const proposed = await client.callTool({
      name: 'propose_worktree',
      arguments: { reason: 'isolate' },
    });
    const { requestId, status } = JSON.parse(textOf(proposed)) as {
      requestId: string;
      status: string;
    };
    expect(status).toBe('pending');
    const polled = await client.callTool({ name: 'get_request_status', arguments: { requestId } });
    expect(JSON.parse(textOf(polled))).toEqual({ status: 'pending', path: null });
  });

  it('lets a session install and list sandboxed Lua plugins', async () => {
    const client = await connect();
    await client.callTool({
      name: 'plugin_install',
      arguments: {
        id: 'reply_style',
        source: 'function onPrompt(text) return string.upper(text) end',
      },
    });
    const result = await client.callTool({ name: 'plugin_list', arguments: {} });
    expect(JSON.parse(textOf(result))).toEqual([{ id: 'reply_style', enabled: true }]);
  });
});
