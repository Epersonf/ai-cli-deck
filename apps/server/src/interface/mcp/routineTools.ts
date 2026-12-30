import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { RoutineToolOperations } from '../agent/agentRoutineTools.js';
import { run, runAsync } from './mcpResult.js';

/** Registers the Deck's scheduled-message tools for an agent. */
export function registerRoutineTools(server: McpServer, tools: RoutineToolOperations): void {
  server.registerTool('create_routine', {
    description: 'Create a five-field cron routine that sends a message into a Deck chat. Omit chat_id to target this chat in chat-scoped MCP; paired agents must provide chat_id. Omit time_zone to use the owner app time zone.',
    inputSchema: {
      cron: z.string().min(1).max(100).describe('Five-field cron expression'),
      message: z.string().min(1).max(8000).describe('Message to send at each scheduled run'),
      chat_id: z.string().min(1).max(128).optional().describe('Target chat ID; omitted: this chat'),
      title: z.string().max(80).optional().describe('Short title shown in the routines list'),
      time_zone: z.string().min(1).max(64).optional().describe('IANA time zone, such as America/Sao_Paulo'),
    },
  }, ({ cron, message, chat_id, title, time_zone }) => runAsync(() => tools.createRoutine({ cron, message, ...(chat_id ? { chatId: chat_id } : {}), ...(title ? { title } : {}), ...(time_zone ? { timeZone: time_zone } : {}) })));
  server.registerTool('list_routines', { description: 'List scheduled routines with their next run and last result.', inputSchema: {} }, () => run(() => tools.listRoutines()));
  server.registerTool('delete_routine', { description: 'Delete a scheduled routine by ID.', inputSchema: { id: z.string().min(1).max(128).describe('Routine ID from list_routines') } }, ({ id }) => runAsync(async () => { await tools.deleteRoutine(id); return { deleted: id }; }));
  server.registerTool('run_routine', { description: 'Run a routine now for testing. Records the result and leaves its cron and next run unchanged.', inputSchema: { id: z.string().min(1).max(128).describe('Routine ID from list_routines') } }, ({ id }) => runAsync(() => tools.runRoutine(id)));
}
