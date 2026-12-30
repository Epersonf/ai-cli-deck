import type { EventBus } from '../domain/events.js';

/** Marker line the Android app reads from the server output to hold or drop its wake locks. */
export const WAKE_MARKER = '[deck-wake]';

export interface WakeDeps {
  bus: EventBus;
  /** True while a background command (a task) is running. */
  tasksRunning(): boolean;
  /** True while any saved routine needs the Android process awake for its next tick. */
  routinesExist(): boolean;
  emit(line: string): void;
  /** How often running tasks are re-checked while the deck is idle. */
  pollMs?: number;
}

/**
 * Says when the deck has work in progress (an agent answering, a command running) and when it is idle.
 * The phone keeps itself awake only while the answer is "busy", so an idle deck costs almost no battery.
 */
export class WakeSignal {
  private readonly busy = new Set<string>();
  private last: boolean | null = null;

  constructor(private readonly deps: WakeDeps) {}

  start(): void {
    this.deps.bus.subscribe((event) => {
      if (event.kind === 'removed') this.busy.delete(event.sessionId);
      else if (event.kind === 'busy') {
        if (event.busy) this.busy.add(event.sessionId);
        else this.busy.delete(event.sessionId);
      } else return;
      this.update();
    });
    setInterval(() => this.update(), this.deps.pollMs ?? 15_000).unref();
    this.update();
  }

  active(): boolean {
    return this.busy.size > 0 || this.deps.tasksRunning() || this.deps.routinesExist();
  }

  private update(): void {
    const now = this.active();
    if (now === this.last) return;
    this.last = now;
    this.deps.emit(`${WAKE_MARKER} ${now ? 1 : 0}`);
  }
}
