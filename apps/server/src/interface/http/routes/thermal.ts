import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { invalid } from '../../../domain/errors.js';
import type { ThermalExecutionGate } from '../../../application/ThermalExecutionGate.js';
import { DEFAULT_SCHEDULING_ALGORITHM, SCHEDULING_ALGORITHMS, SCHEDULING_PRESETS } from '../../../application/SchedulingAlgorithm.js';
import { parseWith } from '../errors.js';
import { isClientRequest } from '../clientRequest.js';

const globalPatchSchema = z.object({
  thresholdC: z.number().min(35).max(50).optional(),
  temperatureLimitC: z.number().min(35).max(50).optional(),
  maxConcurrentChats: z.number().int().min(1).max(32).optional(),
  memoryReserveMiB: z.number().int().min(512).max(8192).optional(),
  memoryPerChatMiB: z.number().int().min(128).max(2048).optional(),
  cpuPausePercent: z.number().int().min(50).max(95).optional(),
  schedulingAlgorithm: z.enum(SCHEDULING_ALGORITHMS).optional(),
}).strict();

const chatPatchSchema = z.object({
  maxConcurrentTurns: z.number().int().min(1).max(32).optional(),
  temperatureLimitC: z.number().min(35).max(50).optional(),
  memoryBudgetMiB: z.number().int().min(128).max(2048).optional(),
}).strict();

export function thermalRoutes(app: FastifyInstance, gate: ThermalExecutionGate, isKnownChat: (id: string) => boolean = () => true): void {
  app.get('/api/resources/performance', async () => gate.snapshot());
  app.put('/api/resources/performance', async (request) => {
    const body = parseWith(globalPatchSchema, request.body);
    if (Object.keys(body).length === 0) throw invalid('At least one overload setting is required');
    const patch = {
      ...(body.maxConcurrentChats !== undefined ? { maxConcurrentChats: body.maxConcurrentChats } : {}),
      ...(body.temperatureLimitC !== undefined ? { temperatureLimitC: body.temperatureLimitC } : {}),
      ...(body.memoryReserveMiB !== undefined ? { memoryReserveMiB: body.memoryReserveMiB } : {}),
      ...(body.memoryPerChatMiB !== undefined ? { memoryPerChatMiB: body.memoryPerChatMiB } : {}),
      ...(body.cpuPausePercent !== undefined ? { cpuPausePercent: body.cpuPausePercent } : {}),
      ...(body.schedulingAlgorithm !== undefined ? { schedulingAlgorithm: body.schedulingAlgorithm } : {}),
    };
    const { thresholdC } = body;
    if (thresholdC !== undefined && patch.temperatureLimitC !== undefined) throw invalid('Specify only one temperature limit field');
    return gate.setSettings({ ...patch, ...(thresholdC !== undefined ? { temperatureLimitC: thresholdC } : {}) }, isClientRequest(request) ? 'external-ai-client' : 'deck-ui');
  });
  app.get('/api/resources/performance/schedulers', async () => ({ current: gate.settings().schedulingAlgorithm, default: DEFAULT_SCHEDULING_ALGORITHM, presets: SCHEDULING_PRESETS }));
  app.get('/api/resources/performance/audit', async () => ({ entries: gate.audit() }));
  app.get<{ Params: { id: string } }>('/api/chats/:id/resources', async (request, reply) => {
    if (!isKnownChat(request.params.id)) return reply.code(404).send({ error: 'Chat not found' });
    return { chatId: request.params.id, chatSettings: gate.chatSettings(request.params.id), globalSettings: gate.settings() };
  });
  app.put<{ Params: { id: string } }>('/api/chats/:id/resources', async (request, reply) => {
    const { id } = request.params;
    if (!isKnownChat(id)) return reply.code(404).send({ error: 'Chat not found' });
    const parsed = parseWith(chatPatchSchema, request.body);
    const body = {
      ...(parsed.maxConcurrentTurns !== undefined ? { maxConcurrentTurns: parsed.maxConcurrentTurns } : {}),
      ...(parsed.temperatureLimitC !== undefined ? { temperatureLimitC: parsed.temperatureLimitC } : {}),
      ...(parsed.memoryBudgetMiB !== undefined ? { memoryBudgetMiB: parsed.memoryBudgetMiB } : {}),
    };
    if (Object.keys(body).length === 0) throw invalid('At least one chat overload setting is required');
    try {
      return { chatId: id, chatSettings: await gate.setChatSettings(id, body, isClientRequest(request) ? 'external-ai-client' : 'deck-ui'), globalSettings: gate.settings() };
    } catch (error) {
      if (error instanceof Error) throw invalid(error.message);
      throw error;
    }
  });
}
