import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { AgentTools } from '../agent/agentTools.js';
import type { DeviceTools } from '../agent/deviceTools.js';
import { registerDeviceTool } from './deviceTool.js';
import { registerMemoryTool } from './memoryTool.js';
import { registerBrowserTools } from './browserTools.js';
import { registerPhoneAndTaskTools } from './phoneTaskTools.js';
import { registerMcpTools } from './registerMcpTools.js';
import { registerLuaPluginTools } from './luaPluginTools.js';
import { registerChatTools } from './chatTools.js';
import { registerSkillTool } from './skillTool.js';
import { registerSecretTool } from './secretTool.js';
import { pageItems } from './pagination.js';
import { run, runAsync } from './mcpResult.js';
import type { ThermalExecutionGate } from '../../application/ThermalExecutionGate.js';
import { registerOverloadTools } from './overloadTools.js';
import { registerRoutineTools } from './routineTools.js';

/** One MCP server per request, bound to the calling session. No tool runs git or writes files. */
export function buildMcpServer(
  tools: AgentTools,
  devices: { tools: DeviceTools; cwd: string } | null = null,
  compact = false,
  loadSkill: ((name: string) => unknown) | null = null,
  overload: { gate: ThermalExecutionGate; chatId: string } | null = null,
): McpServer {
  const server = new McpServer({ name: 'ai-cli-deck', version: '0.1.0' });

  server.registerTool(
    'phone_update',
    { description: 'Ask the paired Android app to open its update screen. The person must review and confirm APK installation in Android.', inputSchema: {} },
    () => runAsync(() => tools.phoneUpdate()),
  );
  server.registerTool(
    'phone_audit',
    { description: 'Read the phone capability audit. It records time, endpoint, and outcome, never request payloads.', inputSchema: {} },
    () => runAsync(() => tools.phoneAudit()),
  );

  server.registerTool(
    'list_sessions',
    {
      description:
        'List sessions across profiles (folder, status, profile ID and label). Credentials are never included. Paginated; continue with nextOffset.',
      inputSchema: {
        offset: z.number().int().nonnegative().optional(),
        limit: z.number().int().min(1).max(100).optional(),
      },
    },
    ({ offset, limit }) =>
      run(() => pageItems(tools.listSessions(), offset ?? 0, limit ?? (compact ? 20 : 50))),
  );
  server.registerTool(
    'session_title',
    {
      description:
        'Name this terminal in the deck (3-6 words, about the task). Omit title to just read the current name. Call it once the topic is clear and again only if it changes.',
      inputSchema: { title: z.string().max(200).optional() },
    },
    ({ title }) => runAsync(() => tools.title(title)),
  );
  server.registerTool(
    'session_meta',
    {
      description:
        'Short notes kept with this session (ids, never content). No args: read all; key only: read; key+value: save (empty value removes).',
      inputSchema: { key: z.string().min(1).optional(), value: z.string().optional() },
    },
    ({ key, value }) => runAsync(() => tools.meta(key, value)),
  );
  server.registerTool(
    'propose_worktree',
    {
      description:
        'Ask the user to create a git worktree for this session. Nothing is created until the user approves. Poll get_request_status.',
      inputSchema: { reason: z.string().min(1).describe('Why a separate worktree is needed') },
    },
    ({ reason }) => run(() => tools.proposeWorktree(reason)),
  );
  server.registerTool(
    'propose_folder',
    {
      description:
        "Ask the user to base this session in another folder (what the Files panel and git changes follow), e.g. when you are working mostly in one project. Nothing changes until the user approves. Poll get_request_status. The running terminal's own directory is not changed: cd yourself.",
      inputSchema: {
        path: z.string().min(1).describe('Absolute path of an existing folder'),
        reason: z.string().optional().describe('Why this folder'),
      },
    },
    ({ path, reason }) => runAsync(() => tools.proposeFolder(path, reason ?? '')),
  );
  server.registerTool(
    'get_request_status',
    {
      description:
        'Status of an approval request: pending, approved (with the new path) or rejected.',
      inputSchema: { requestId: z.string().min(1) },
    },
    ({ requestId }) => run(() => tools.requestStatus(requestId)),
  );

  registerPhoneAndTaskTools(server, tools, compact);
  registerMcpTools(server, tools);
  registerBrowserTools(server, tools, compact ? 6000 : 16000);
  registerSecretTool(server, tools);
  registerMemoryTool(server, tools);
  registerLuaPluginTools(server, tools);
  registerChatTools(server, tools, compact);
  if (tools.createRoutine && tools.listRoutines && tools.deleteRoutine && tools.runRoutine)
    registerRoutineTools(server, { createRoutine: tools.createRoutine, listRoutines: tools.listRoutines, deleteRoutine: tools.deleteRoutine, runRoutine: tools.runRoutine });
  if (overload) registerOverloadTools(server, overload.gate, overload.chatId);
  const storageUsage = tools.storageUsage;
  if (storageUsage)
    server.registerTool(
      'storage_usage',
      {
        description:
          'Read-only disk usage inventory inside the configured Deck storage root (Android uses the PRoot rootfs with mounted app tmp/config; desktop defaults to the current user home). Lists immediate children sorted largest first; directory sizes are recursive. Symlinks and other filesystems are skipped. Bounded to 20,000 entries or 15 seconds; complete=false means reported directory sizes are partial. Call again on a large child path to inspect it. Does not delete anything.',
        inputSchema: {
          path: z.string().max(4096).optional().describe('Absolute folder path, default /'),
          limit: z.number().int().min(1).max(200).optional(),
        },
      },
      ({ path, limit }) => runAsync(() => storageUsage(path ?? '/', limit ?? 100)),
    );
  if (loadSkill) registerSkillTool(server, loadSkill);
  if (devices) registerDeviceTool(server, devices.tools, devices.cwd);
  return server;
}
