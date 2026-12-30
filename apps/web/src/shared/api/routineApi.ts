import { OwnerTimeZoneSchema, RoutineListSchema } from '@deck/shared';
import { z } from 'zod';
import { request } from './client';

const RunResultSchema = z.object({ id: z.string(), outcome: z.enum(['sent', 'skippedArchived', 'skippedQueued', 'failed']) });

/** The owner's scheduled messages. */
export const routineApi = {
  list: () => request(RoutineListSchema, 'GET', '/api/routines'),
  remove: (id: string) => request(z.unknown(), 'DELETE', `/api/routines/${encodeURIComponent(id)}`),
  runNow: (id: string) => request(RunResultSchema, 'POST', `/api/routines/${encodeURIComponent(id)}/run`),
  setTimeZone: (timeZone: string) => request(z.unknown(), 'PUT', '/api/routines/time-zone', OwnerTimeZoneSchema.parse({ timeZone })),
};
