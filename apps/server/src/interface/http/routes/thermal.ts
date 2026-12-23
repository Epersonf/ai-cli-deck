import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { invalid } from '../../../domain/errors.js';
import type { ThermalExecutionGate } from '../../../application/ThermalExecutionGate.js';
import { SCHEDULING_GRANULARITIES } from '../../../application/SchedulingGranularity.js';
import type { ChatUsageSampler } from '../../../application/usage/ChatUsageSampler.js';
import { DEFAULT_SCHEDULING_ALGORITHM, SCHEDULING_ALGORITHMS, SCHEDULING_PRESETS } from '../../../application/SchedulingAlgorithm.js';
import { definedOnly } from './definedOnly.js';
import { parseWith } from '../errors.js';
import { isClientRequest } from '../clientRequest.js';

const globalPatchSchema = z.object({
  thresholdC: z.number().min(35).max(50).nullable().optional(),
  temperatureLimitC: z.number().min(35).max(50).nullable().optional(),
  maxConcurrentChats: z.number().int().min(1).max(32).optional(),
  memoryReserveMiB: z.number().int().min(512).max(8192).nullable().optional(),
  memoryPerChatMiB: z.number().int().min(128).max(2048).nullable().optional(),
  cpuPausePercent: z.number().int().min(50).max(95).nullable().optional(),
  schedulingAlgorithm: z.enum(SCHEDULING_ALGORITHMS).optional(),
  schedulingGranularity: z.enum(SCHEDULING_GRANULARITIES).optional(),
  chatMemoryLimitMiB: z.number().int().min(128).max(16384).nullable().optional(),
  chatCpuLimitPercent: z.number().int().min(5).max(100).nullable().optional(),
}).strict();

const chatPatchSchema = z.object({
  maxConcurrentTurns: z.number().int().min(1).max(32).optional(),
  temperatureLimitC: z.number().min(35).max(50).nullable().optional(),
  memoryBudgetMiB: z.number().int().min(128).max(2048).nullable().optional(),
  memoryLimitMiB: z.number().int().min(128).max(16384).nullable().optional(),
  cpuLimitPercent: z.number().int().min(5).max(100).nullable().optional(),
}).strict();

export function thermalRoutes(app: FastifyInstance, gate: ThermalExecutionGate, isKnownChat: (id: string) => boolean = () => true, usage?: ChatUsageSampler): void {
  app.get('/api/resources/performance', async () => gate.snapshot());
  app.put('/api/resources/performance', async (request) => {
    const body = parseWith(globalPatchSchema, request.body);
    if (Object.keys(body).length === 0) throw invalid('At least one overload setting is required');
    const { thresholdC, ...rest } = body;
    const patch = definedOnly(rest);
    if (thresholdC !== undefined && rest.temperatureLimitC !== undefined) throw invalid('Specify only one temperature limit field');
    return gate.setSettings({ ...patch, ...(thresholdC !== undefined ? { temperatureLimitC: thresholdC } : {}) }, isClientRequest(request) ? 'external-ai-client' : 'deck-ui');
  });
  app.get('/api/resources/performance/schedulers', async () => ({ current: gate.settings().schedulingAlgorithm, default: DEFAULT_SCHEDULING_ALGORITHM, presets: SCHEDULING_PRESETS }));
  app.get('/api/resources/performance/usage', async () => ({ chats: usage?.all() ?? [] }));
  app.get('/api/resources/performance/audit', async () => ({ entries: gate.audit() }));
  app.get<{ Params: { id: string } }>('/api/chats/:id/resources', async (request, reply) => {
    if (!isKnownChat(request.params.id)) return reply.code(404).send({ error: 'Chat not found' });
    return { chatId: request.params.id, chatSettings: gate.chatSettings(request.params.id), globalSettings: gate.settings() };
  });
  app.put<{ Params: { id: string } }>('/api/chats/:id/resources', async (request, reply) => {
    const { id } = request.params;
    if (!isKnownChat(id)) return reply.code(404).send({ error: 'Chat not found' });
    const parsed = parseWith(chatPatchSchema, request.body);
    const body = definedOnly(parsed);
    if (Object.keys(body).length === 0) throw invalid('At least one chat overload setting is required');
    try {
      return { chatId: id, chatSettings: await gate.setChatSettings(id, body, isClientRequest(request) ? 'external-ai-client' : 'deck-ui'), globalSettings: gate.settings() };
    } catch (error) {
      if (error instanceof Error) throw invalid(error.message);
      throw error;
    }
  });
}
