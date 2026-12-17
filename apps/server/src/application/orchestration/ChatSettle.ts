import type { ChatEvent } from '@deck/shared';
import type { EventBus } from '../../domain/events.js';

interface State {
  busy: boolean;
  permissions: Set<string>;
  tasks: Set<string>;
}

/**
 * Knows when a chat has stopped for good: no answer being written, no background task running,
 * no permission waiting. A short grace after "not busy" lets a queued message start first.
 */
export class ChatSettle {
  private readonly states = new Map<string, State>();
  private readonly listeners = new Set<(sessionId: string) => void>();

  constructor(
    private readonly bus: EventBus,
    private readonly graceMs = 150,
  ) {}

  start(): void {
    this.bus.subscribe((event) => {
      if (event.kind === 'removed') this.states.delete(event.sessionId);
      else if (event.kind === 'busy') this.onBusy(event.sessionId, event.busy);
      else if (event.kind === 'chat') this.onStep(event.sessionId, event.event);
    });
  }

  /** Called with the chat id each time a chat settles. Returns how to stop listening. */
  subscribe(listener: (sessionId: string) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  isSettled(sessionId: string): boolean {
    const state = this.states.get(sessionId);
    return !state || (!state.busy && state.permissions.size === 0 && state.tasks.size === 0);
  }

  private state(id: string): State {
    const known = this.states.get(id);
    if (known) return known;
    const fresh: State = { busy: false, permissions: new Set(), tasks: new Set() };
    this.states.set(id, fresh);
    return fresh;
  }

  private onBusy(id: string, busy: boolean): void {
    this.state(id).busy = busy;
    if (!busy) this.check(id);
  }

  private onStep(id: string, step: ChatEvent): void {
    const state = this.state(id);
    if (step.t === 'permission') state.permissions.add(step.id);
    else if (step.t === 'permission-done') state.permissions.delete(step.id);
    else if (step.t === 'task') {
      if (step.state === 'running') state.tasks.add(step.id);
      else state.tasks.delete(step.id);
    } else return;
    this.check(id);
  }

  private check(id: string): void {
    setTimeout(() => {
      if (!this.isSettled(id)) return;
      for (const listener of this.listeners) listener(id);
    }, this.graceMs).unref();
  }
}
