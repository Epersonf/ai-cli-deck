import { randomUUID } from 'node:crypto';
import type { EventBus } from '../domain/events.js';
import type { SessionManager } from '../application/SessionManager.js';
import { chatLabel } from '../application/chatLabel.js';
import { RoutineScheduler } from '../application/routines/RoutineScheduler.js';
import { RoutineService } from '../application/routines/RoutineService.js';
import type { RoutineChats } from '../application/routines/RoutineChats.js';
import { SqliteRoutineStore } from './store/SqliteRoutineStore.js';

/** Opens routine persistence after session restore and starts the server-side scheduler. */
export async function routineWiring(sessions: SessionManager, bus: EventBus, path: string) {
  const store = await SqliteRoutineStore.open(path);
  const chats: RoutineChats = {
    exists: (id) => sessions.get(id) !== undefined,
    isArchived: (id) => sessions.get(id)?.archivedAt !== null,
    name: chatLabel(sessions),
    queuedTexts: (id) => sessions.queued(id).map(({ text }) => text),
    send: (id, text) => sessions.sendOrQueue(id, text),
  };
  const service = new RoutineService({
    store,
    chats,
    now: () => Date.now(),
    newId: randomUUID,
    serverTimeZone: () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
  });
  const scheduler = new RoutineScheduler({ store, chats, now: () => Date.now() });
  const unsubscribe = bus.subscribe((event) => {
    if (event.kind === 'removed') void service.removeForChat(event.sessionId);
  });
  scheduler.start();
  return { service, stop: () => { scheduler.stop(); unsubscribe(); } };
}
