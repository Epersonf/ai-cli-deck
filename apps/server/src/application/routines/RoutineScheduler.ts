import type { Routine, RoutineRun } from '@deck/shared';
import { CronSchedule } from '../../domain/routine/CronSchedule.js';
import type { RoutineStore } from '../../domain/routine/RoutineStore.js';
import { notFound } from '../../domain/errors.js';
import type { RoutineChats } from './RoutineChats.js';
import { routineHeader } from './routineHeader.js';

interface Deps {
  store: RoutineStore;
  chats: RoutineChats;
  now(): number;
}

const TICK_MS = 20_000;

/**
 * Sends each routine's message when its time comes. It runs inside the deck server, with no window open.
 * Times that passed while the server was stopped are skipped, never replayed.
 */
export class RoutineScheduler {
  private readonly checked = new Map<string, number>();
  private readonly startedAt: number;
  private timer: NodeJS.Timeout | null = null;

  constructor(private readonly deps: Deps) {
    this.startedAt = deps.now();
  }

  start(): void {
    this.timer ??= setInterval(() => void this.tick().catch(() => undefined), TICK_MS);
    this.timer.unref();
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  async tick(): Promise<void> {
    const now = this.deps.now();
    await Promise.all(this.due(now).map((routine) => this.run(routine, now)));
  }

  async runNow(id: string): Promise<RoutineRun['outcome']> {
    const routine = this.deps.store.list().find((item) => item.id === id);
    if (!routine) throw notFound('Routine');
    return (await this.run(routine, this.deps.now())).outcome;
  }

  private due(now: number): Routine[] {
    return this.deps.store.list().filter((routine) => {
      const from = this.checked.get(routine.id) ?? Math.max(this.startedAt, Date.parse(routine.createdAt));
      this.checked.set(routine.id, now);
      const next = CronSchedule.parse(routine.cron).next(from, routine.timeZone);
      return next !== null && next <= now;
    });
  }

  private async run(routine: Routine, now: number): Promise<RoutineRun> {
    const lastRun: RoutineRun = { at: new Date(now).toISOString(), outcome: await this.deliver(routine, now) };
    const kept = this.deps.store.list().some((other) => other.id === routine.id);
    if (kept) await this.deps.store.save({ ...routine, lastRun });
    return lastRun;
  }

  private async deliver(routine: Routine, now: number): Promise<RoutineRun['outcome']> {
    const { chats } = this.deps;
    const { id, chatId, title, cron, timeZone, message } = routine;
    if (chats.isArchived(chatId)) return 'skippedArchived';
    const header = routineHeader(id);
    if (chats.queuedTexts(chatId).some((text) => text.startsWith(header))) return 'skippedQueued';
    const name = title === '' ? '' : ` "${title}"`;
    const at = new Date(now).toISOString();
    try {
      await chats.send(chatId, `${header}${name} · cron "${cron}" (${timeZone}) · ${at}]\n${message}`);
      return 'sent';
    } catch {
      return 'failed';
    }
  }
}
