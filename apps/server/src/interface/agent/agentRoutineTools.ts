import type { RoutineView, RoutineRun } from '@deck/shared';
import { invalid, notFound } from '../../domain/errors.js';
import type { RoutineInput } from '../../application/routines/RoutineInput.js';
import type { Container } from '../container.js';

export interface RoutineToolOperations {
  createRoutine(input: Omit<RoutineInput, 'chatId'> & { chatId?: string }): Promise<RoutineView>;
  listRoutines(): RoutineView[];
  deleteRoutine(id: string): Promise<void>;
  runRoutine(id: string): Promise<{ id: string; outcome: RoutineRun['outcome']; note?: string }>;
}

/** Routine controls for an agent; an internal agent defaults new routines to its own chat. */
export function agentRoutineTools(service: Container['routines'], sessionId: string | null): Partial<RoutineToolOperations> {
  if (!service) return {};
  return {
    createRoutine: (input) => {
      const chatId = input.chatId ?? sessionId;
      if (!chatId) throw invalid('chatId is required for an external agent');
      return service.create({ ...input, chatId });
    },
    listRoutines: () => service.list(),
    deleteRoutine: (id) => service.remove(id),
    runRoutine: async (id) => {
      const routine = service.list().find((item) => item.id === id);
      if (!routine) throw notFound('Routine');
      const outcome = await service.runNow(id);
      const note = routine.chatId === sessionId
        ? 'This routine targets the current chat; its message is queued and arrives after the current response finishes.'
        : undefined;
      return { id, outcome, ...(note ? { note } : {}) };
    },
  };
}
