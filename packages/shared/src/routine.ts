import { z } from 'zod';

export const ROUTINE_LIMITS = { total: 50, message: 8000, title: 80 } as const;

export const RoutineRunSchema = z.object({
  at: z.string(),
  outcome: z.enum(['sent', 'skippedArchived', 'skippedQueued', 'failed']),
});
export type RoutineRun = z.infer<typeof RoutineRunSchema>;

/** A message the deck sends by itself to a chat, at the times of a cron expression. */
export const RoutineSchema = z.object({
  id: z.string().min(1),
  chatId: z.string().min(1),
  cron: z.string().min(1),
  timeZone: z.string().min(1),
  message: z.string().min(1).max(ROUTINE_LIMITS.message),
  title: z.string().max(ROUTINE_LIMITS.title),
  createdAt: z.string(),
  lastRun: RoutineRunSchema.nullable(),
});
export type Routine = z.infer<typeof RoutineSchema>;

export const RoutineViewSchema = RoutineSchema.extend({ nextRun: z.string().nullable(), chatName: z.string() });
export type RoutineView = z.infer<typeof RoutineViewSchema>;

export const RoutineListSchema = z.object({ routines: z.array(RoutineViewSchema) });
export const OwnerTimeZoneSchema = z.object({ timeZone: z.string().min(1).max(64) });
