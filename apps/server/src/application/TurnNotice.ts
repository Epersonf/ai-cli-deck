import type { EventBus } from '../domain/events.js';
import type { ChatBook } from './ChatBook.js';

/** Reports when a turn ends by itself or is interrupted. */
export class TurnNotice {
  private stopped = false;
  private active = false;

  constructor(
    private readonly id: string,
    private readonly bus: EventBus,
    private readonly book: ChatBook,
  ) {}

  /** A message was handed to the agent. */
  began(): void {
    this.stopped = false;
    this.active = true;
  }

  /** Publishes a separate stop event; it does not turn the interrupted answer into a finish. */
  stop(): void {
    if (!this.active) return;
    this.stopped = true;
    this.active = false;
    this.bus.publish({ kind: 'turn-stopped', sessionId: this.id });
  }

  ended(error: string | null): void {
    if (this.stopped) return;
    this.active = false;
    this.bus.publish({
      kind: 'turn-done',
      sessionId: this.id,
      error,
      answer: this.book.lastAnswer(),
    });
  }
}
