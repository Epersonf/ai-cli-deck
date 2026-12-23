import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { ChatOverloadSettings, OverloadSettings, ThermalExecutionGate } from '../../application/ThermalExecutionGate.js';
import { SCHEDULING_ALGORITHMS, SCHEDULING_PRESETS } from '../../application/SchedulingAlgorithm.js';
import { SCHEDULING_GRANULARITIES } from '../../application/SchedulingGranularity.js';
import { run, runAsync } from './mcpResult.js';

const globalSchema = z.object({
  maxConcurrentChats: z.number().int().min(1).max(32).optional(),
  temperatureLimitC: z.number().min(35).max(50).nullable().optional(),
  memoryReserveMiB: z.number().int().min(512).max(8192).nullable().optional(),
  memoryPerChatMiB: z.number().int().min(128).max(2048).nullable().optional(),
  cpuPausePercent: z.number().int().min(50).max(95).nullable().optional(),
  schedulingAlgorithm: z.enum(SCHEDULING_ALGORITHMS).optional(),
  schedulingGranularity: z.enum(SCHEDULING_GRANULARITIES).optional(),
  chatMemoryLimitMiB: z.number().int().min(128).max(16384).nullable().optional(),
  chatCpuLimitPercent: z.number().int().min(5).max(100).nullable().optional(),
}).strict();

const chatSchema = z.object({
  maxConcurrentTurns: z.number().int().min(1).max(32).optional(),
  temperatureLimitC: z.number().min(35).max(50).nullable().optional(),
  memoryBudgetMiB: z.number().int().min(128).max(2048).nullable().optional(),
  memoryLimitMiB: z.number().int().min(128).max(16384).nullable().optional(),
  cpuLimitPercent: z.number().int().min(5).max(100).nullable().optional(),
}).strict();

/** Exposes authenticated resource controls for this MCP session and the global host ceiling. */
export function registerOverloadTools(server: McpServer, gate: ThermalExecutionGate, chatId: string): void {
  server.registerTool(
    'resource_status',
    { description: 'Read host CPU, memory, temperature, active work, the visible queue preview, and safe concurrency ceilings.', inputSchema: {} },
    () => run(() => gate.snapshot()),
  );
  server.registerTool(
    'set_resource_limits',
    {
      description: 'Set global concurrent chat, temperature, memory, or CPU limits, the per-chat RAM/CPU limits, and whether round-robin rotates by whole request or by each command. Values stay within host safety bounds and changes are audited.',
      inputSchema: {
        maxConcurrentChats: globalSchema.shape.maxConcurrentChats,
        temperatureLimitC: globalSchema.shape.temperatureLimitC,
        memoryReserveMiB: globalSchema.shape.memoryReserveMiB,
        memoryPerChatMiB: globalSchema.shape.memoryPerChatMiB,
        cpuPausePercent: globalSchema.shape.cpuPausePercent,
        schedulingAlgorithm: globalSchema.shape.schedulingAlgorithm,
        schedulingGranularity: globalSchema.shape.schedulingGranularity,
        chatMemoryLimitMiB: globalSchema.shape.chatMemoryLimitMiB,
        chatCpuLimitPercent: globalSchema.shape.chatCpuLimitPercent,
      },
    },
    (patch) => runAsync(() => {
      if (Object.values(patch).every((value) => value === undefined)) throw new Error('At least one overload setting is required');
      const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined)) as Partial<OverloadSettings>;
      return gate.setSettings(defined, 'external-ai-client');
    }),
  );
  server.registerTool(
    'set_chat_resource_limits',
    {
      description: 'Set safe concurrency, temperature, or memory limits for the current chat. Chat values cannot exceed global ceilings.',
      inputSchema: {
        maxConcurrentTurns: chatSchema.shape.maxConcurrentTurns,
        temperatureLimitC: chatSchema.shape.temperatureLimitC,
        memoryBudgetMiB: chatSchema.shape.memoryBudgetMiB,
        memoryLimitMiB: chatSchema.shape.memoryLimitMiB,
        cpuLimitPercent: chatSchema.shape.cpuLimitPercent,
      },
    },
    (patch) => runAsync(() => {
      if (Object.values(patch).every((value) => value === undefined)) throw new Error('At least one chat resource setting is required');
      const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined)) as Partial<ChatOverloadSettings>;
      return gate.setChatSettings(chatId, defined, 'external-ai-client');
    }),
  );
  server.registerTool(
    'resource_schedulers',
    { description: 'List the ready-made queue scheduling algorithms (default round-robin) and the one in use. Change it with set_resource_limits schedulingAlgorithm.', inputSchema: {} },
    () => run(() => ({ current: gate.settings().schedulingAlgorithm, presets: SCHEDULING_PRESETS })),
  );
  server.registerTool(
    'resource_audit',
    { description: 'Read recent attributed changes to global and chat overload limits.', inputSchema: {} },
    () => run(() => gate.audit()),
  );
}
