import { ROUTINE_LIMITS, type Routine, type RoutineRun, type RoutineView } from '@deck/shared';
import { conflict, invalid, notFound } from '../../domain/errors.js';
import { CronSchedule } from '../../domain/routine/CronSchedule.js';
import type { RoutineStore } from '../../domain/routine/RoutineStore.js';
import { wallClock } from '../../domain/routine/wallClock.js';
import type { RoutineChats } from './RoutineChats.js';
import type { RoutineInput } from './RoutineInput.js';
import { RoutineScheduler } from './RoutineScheduler.js';

interface Deps {
  store: RoutineStore;
  chats: RoutineChats;
  now(): number;
  newId(): string;
  serverTimeZone(): string;
}

/** Creates, lists, removes, and runs routines; the scheduler handles timed delivery. */
export class RoutineService {
  private readonly scheduler: RoutineScheduler;

  constructor(private readonly deps: Deps) {
    this.scheduler = new RoutineScheduler(deps);
  }

  list(): RoutineView[] {
    return this.deps.store.list().map((routine) => this.view(routine));
  }

  hasAny(): boolean {
    return this.deps.store.list().length > 0;
  }

  async create(input: RoutineInput): Promise<RoutineView> {
    const { store, chats, now, newId, serverTimeZone } = this.deps;
    const message = input.message.trim();
    if (message === '') throw invalid('The message of a routine cannot be empty');
    if (message.length > ROUTINE_LIMITS.message) throw invalid('The message of a routine is too long');
    if (!chats.exists(input.chatId)) throw notFound(`Chat ${input.chatId}`);
    const timeZone = this.checkedZone(input.timeZone ?? store.ownerTimeZone() ?? serverTimeZone());
    if (CronSchedule.parse(input.cron).next(now(), timeZone) === null)
      throw invalid('This cron expression never runs');
    if (store.list().length >= ROUTINE_LIMITS.total) throw conflict('Too many routines: delete one first');
    const routine: Routine = {
      id: newId(),
      chatId: input.chatId,
      cron: input.cron.trim(),
      timeZone,
      message,
      title: (input.title ?? '').trim().slice(0, ROUTINE_LIMITS.title),
      createdAt: new Date(now()).toISOString(),
      lastRun: null,
    };
    await store.save(routine);
    return this.view(routine);
  }

  async remove(id: string): Promise<void> {
    if (!this.deps.store.list().some((routine) => routine.id === id)) throw notFound('Routine');
    await this.deps.store.remove(id);
  }

  async runNow(id: string): Promise<RoutineRun['outcome']> {
    return this.scheduler.runNow(id);
  }

  async removeForChat(chatId: string): Promise<void> {
    for (const routine of this.deps.store.list())
      if (routine.chatId === chatId) await this.deps.store.remove(routine.id);
  }

  async rememberTimeZone(timeZone: string): Promise<void> {
    const zone = this.checkedZone(timeZone);
    if (zone !== this.deps.store.ownerTimeZone()) await this.deps.store.saveOwnerTimeZone(zone);
  }

  private checkedZone(timeZone: string): string {
    try {
      wallClock(timeZone);
    } catch {
      throw invalid(`Unknown time zone "${timeZone}" (use an IANA name such as America/Sao_Paulo)`);
    }
    return timeZone;
  }

  private view(routine: Routine): RoutineView {
    const next = CronSchedule.parse(routine.cron).next(this.deps.now(), routine.timeZone);
    return {
      ...routine,
      nextRun: next === null ? null : new Date(next).toISOString(),
      chatName: this.deps.chats.name(routine.chatId),
    };
  }
}
