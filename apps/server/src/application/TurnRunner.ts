import { guardedSink } from './guardedSink.js';
import type { ImageInput, McpReloadResult } from '@deck/shared';
import type { AgentPort, AgentRun, AgentSink, AgentSpec } from '../domain/agent.js';
import type { ChatBook } from './ChatBook.js';
import type { ChatSettings, RunState } from './ChatSettings.js';
import type { TurnNotice } from './TurnNotice.js';
import type { ThermalExecutionGate } from './ThermalExecutionGate.js';
import { TurnSlot } from './TurnSlot.js';

export interface RunnerDeps {
  agent: AgentPort;
  book: ChatBook;
  settings: ChatSettings;
  notice: TurnNotice;
  spec(state: RunState): AgentSpec;
  /** What the agent reports into (made after the runner, so asked for when a run starts). */
  sink(): AgentSink;
  isBusy(): boolean;
  setBusy(busy: boolean): void;
  executionGate?: ThermalExecutionGate;
  chatId?: string;
}

/** Messages waiting for their turn, and the agent run that answers them one at a time. */
export class TurnRunner {
  /** The run behind the chat, while there is one. */
  run: AgentRun | null = null;
  private generation = 0;
  private retire: (cleanup: boolean) => void = () => {};
  current: { id: string; prompt: string; images: readonly ImageInput[] } | null = null;
  private readonly slot: TurnSlot;
  /** `prompt` is what the agent is told: the text, or a replay in front of it. */
  private readonly queue: { id: string; prompt: string; images: readonly ImageInput[] }[] = [];

  constructor(private readonly d: RunnerDeps) {
    this.slot = new TurnSlot(d.executionGate, d.chatId);
  }

  enqueue(id: string, prompt: string, images: readonly ImageInput[]): void {
    this.queue.push({ id, prompt, images });
    if (!this.d.isBusy()) this.dispatch();
  }

  /** Attempts provider-native steering; accepted runs commit the chat step before finishing. */
  steer(input: { id: string; text: string; images: readonly ImageInput[] }, accepted: () => void) {
    if (!this.d.isBusy() || !this.current || !this.run?.steer) return Promise.resolve(false);
    return this.run.steer(input, accepted);
  }

  /** Starts the next waiting message, if any. */
  dispatch(): void {
    if (this.current) return;
    const next = this.queue.shift();
    if (!next) return;
    const { settings, book, notice } = this.d;
    this.current = next;
    this.d.setBusy(true);
    const controller = new AbortController();
    void this.start(next, controller, settings, book, notice);
  }

  private start(
    next: { id: string; prompt: string; images: readonly ImageInput[] },
    controller: AbortController,
    settings: ChatSettings,
    book: ChatBook,
    notice: TurnNotice,
  ): void {
    const begin = (release?: () => void): void => {
      if (controller.signal.aborted || this.current !== next) { release?.(); return; }
      this.slot.hold(release);
      notice.began();
      book.add({ t: 'turn-start' });
      try {
        if (!this.run) {
          const generation = ++this.generation;
          let cleanup = false;
          this.retire = (keep) => { cleanup = keep; };
          this.run = this.d.agent.start(
            this.slot.withCommands(this.d.spec(settings.run())),
            guardedSink(this.d.sink(), () => this.generation === generation, () => cleanup),
          );
        }
        settings.started();
        this.run.send({ id: next.id, text: next.prompt, images: next.images });
      } catch (error) { this.failStart(controller, error); }
    };
    this.slot.request(controller, begin, (error: unknown) => this.failStart(controller, error));
  }

  private failStart(controller: AbortController, error: unknown): void {
    if (controller.signal.aborted) return;
    this.run = null;
    const message = error instanceof Error ? error.message : String(error);
    this.d.sink().event({ t: 'turn-end', error: message, costUsd: null, durationMs: null });
  }

  finished(): void {
    this.slot.endTurn();
    this.current = null;
  }

  release(cleanup = false): void {
    this.slot.drop();
    this.retire(cleanup);
    this.slot.dropCommands();
    this.generation += 1;
    const run = this.run;
    this.run = null;
    run?.close();
  }

  resume(id: string, prompt: string, images: readonly ImageInput[]): void {
    this.queue.unshift({ id, prompt, images });
    this.dispatch();
  }

  /** Loads MCP servers into the running agent; with no run yet, the first message starts with them anyway. */
  async reloadMcp(servers: Record<string, unknown>): Promise<McpReloadResult> {
    return (await this.run?.reloadMcp?.(servers)) ?? { added: [], removed: [], errors: {} };
  }

  /** Stops the answer being written and drops what was waiting. */
  interrupt(): void {
    this.slot.drop();
    this.d.notice.stop();
    this.queue.length = 0;
    this.run?.interrupt();
    if (this.d.isBusy() && !this.run)
      this.d.sink().event({ t: 'turn-end', error: null, costUsd: null, durationMs: null });
  }

  /** Ends the run (a later message starts a new one) and drops what was waiting. */
  close(): void {
    this.queue.length = 0;
    this.release();
    this.current = null;
  }
}
