import { RoutineScheduler } from '../application/routines/RoutineScheduler.js';
import { RoutineService } from '../application/routines/RoutineService.js';
import { FakeRoutineChats } from './FakeRoutineChats.js';
import { MemoryRoutineStore } from './MemoryRoutineStore.js';

/** The routine services over fakes, with a clock the test moves (starts 2026-12-29 11:10 UTC). */
export function createRoutineKit(chatIds: readonly string[] = ['chat-1', 'chat-2']) {
  let now = Date.parse('2026-12-29T11:10:00Z');
  let made = 0;
  const store = new MemoryRoutineStore();
  const chats = new FakeRoutineChats(chatIds);
  const clock = { now: () => now, set: (at: string) => void (now = Date.parse(at)) };
  const restartScheduler = (): RoutineScheduler => new RoutineScheduler({ store, chats, now: clock.now });
  const service = new RoutineService({
    store,
    chats,
    now: clock.now,
    newId: () => `routine-${(made += 1)}`,
    serverTimeZone: () => 'UTC',
  });
  return { store, chats, clock, service, scheduler: restartScheduler(), restartScheduler, sent: chats.sent };
}
