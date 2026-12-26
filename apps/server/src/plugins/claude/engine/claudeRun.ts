import { providerRetry } from '../../../domain/providerRetry.js';
import type {
  AgentConfig,
  AgentRun,
  AgentSink,
  AgentSpec,
  PermissionAnswer,
  UserInput,
} from '../../../domain/agent.js';
import type { QueryFn, QueryLike } from './claudeDriver.js';
import { isOwnAnswer, mapClaudeMessage, newMapState } from './claudeMap.js';
import { applyAutoCompact, claudeMode, claudeOptions, claudeUserMessage } from './claudeOptions.js';
import { ClaudePermissions } from './claudePermissions.js';
import { reloadClaudeMcp } from './claudeMcp.js';
import { runningTasks, stopTasks } from './claudeTasks.js';
import { markAuth } from '../../../domain/authError.js';
import { cutRun, stopAnswer } from './claudeStop.js';
import { IdleTimer } from '../../../infrastructure/agents/idleTimer.js';
import { InputChannel } from '../../../infrastructure/agents/inputChannel.js';

/** A run nobody has talked to for this long is closed (the next message resumes the chat). */
const IDLE_CLOSE_MS = 15 * 60_000;

/** One conversation with Claude: a long-lived SDK query fed by an input channel. */
export class ClaudeRun implements AgentRun {
  private readonly input = new InputChannel<Record<string, unknown>>();
  private readonly permissions: ClaudePermissions;
  private readonly abort = new AbortController();
  private readonly state = newMapState();
  private query: QueryLike | null = null;
  private mode: AgentSpec['mode'];
  private turn = false;
  /** Closes the run when idle, but never while background tasks (a dev server...) still run in it. */
  private readonly idle = new IdleTimer(
    IDLE_CLOSE_MS,
    () => !this.turn && runningTasks(this.state.tasks) > 0,
    () => this.close(),
  );
  private readonly cut = (): void => cutRun(this.abort, this.query);
  private stderr = '';
  private interrupted = false;
  /** Cancels the forced cut of a stop in progress. */
  private cancelCut: () => void = () => undefined;
  /** The sink, with an answer the person stopped reported as finished rather than failed. */
  private readonly out: AgentSink;

  constructor(
    private readonly spec: AgentSpec,
    private readonly sink: AgentSink,
    private readonly queryFn: QueryFn,
  ) {
    this.mode = spec.mode;
    this.permissions = new ClaudePermissions(sink, () => this.mode === 'bypassPermissions');
    this.out = {
      ...sink,
      event: (e) => sink.event(e.t === 'turn-end' && this.interrupted ? { ...e, error: null } : e),
    };
  }

  send(input: UserInput): void {
    this.idle.clear();
    this.cancelCut();
    this.turn = true;
    this.interrupted = false;
    this.input.push(claudeUserMessage(input.id, input.text, input.images));
    if (!this.query) void this.consume();
  }
  private async consume(): Promise<void> {
    const options = claudeOptions(this.spec, {
      abortController: this.abort,
      canUseTool: this.permissions.ask,
      stderr: (data: unknown) => (this.stderr = (this.stderr + String(data)).slice(-2000)),
    });
    let failure: unknown = null;
    try {
      this.query = this.queryFn({ prompt: this.input.iterate(), options });
      for await (const msg of this.query) {
        // The agent can start an answer by itself (told a background task ended).
        if (!this.turn && isOwnAnswer(msg)) this.begin();
        mapClaudeMessage(msg, this.state, this.out);
        if (msg.type === 'result') this.turnOver();
      }
    } catch (error) {
      if (!this.abort.signal.aborted) failure = error;
    } finally {
      this.finish(failure);
    }
  }
  private begin(): void {
    this.idle.clear();
    this.turn = true;
    this.sink.event({ t: 'turn-start' });
  }
  private finish(failure: unknown): void {
    this.permissions.denyAll();
    stopTasks(this.state.tasks, this.sink);
    if (this.turn) {
      this.turn = false;
      const stopped = this.abort.signal.aborted;
      const text =
        failure instanceof Error
          ? failure.message
          : typeof failure === 'string'
            ? failure
            : this.stderr.trim() || 'The agent stopped';
      const retry = !stopped && !this.interrupted ? providerRetry(failure ?? text) : null;
      this.sink.event({
        ...(retry ? { retry } : {}),
        t: 'turn-end',
        error: stopped || this.interrupted ? null : markAuth(text),
        costUsd: null,
        durationMs: null,
      });
    }
    this.input.close();
    this.sink.ended();
  }
  private turnOver(): void {
    this.cancelCut();
    this.turn = false;
    this.stderr = '';
    this.idle.start();
  }

  interrupt(): void {
    if (!this.query) return;
    this.interrupted = true;
    this.cancelCut();
    this.cancelCut = stopAnswer(this.query, () => this.cut());
  }
  setConfig(patch: Partial<AgentConfig>): void {
    const q = this.query;
    if (patch.model !== undefined)
      void q?.setModel(patch.model ?? undefined).catch(() => undefined);
    if (patch.mode) {
      this.mode = patch.mode;
      void q?.setPermissionMode(claudeMode(patch.mode)).catch(() => undefined);
    }
    if (patch.autoCompact !== undefined) applyAutoCompact(q, patch.autoCompact);
  }

  answer(id: string, answer: PermissionAnswer): void {
    this.permissions.answer(id, answer);
  }

  reloadMcp = (servers: Record<string, unknown>) =>
    reloadClaudeMcp(this.query, servers, this.spec.mcpUrl);

  stopTask(taskId: string): void {
    void this.query?.stopTask(taskId).catch(() => undefined);
  }

  close(): void {
    this.idle.clear();
    this.input.close();
    if (this.turn) this.cut();
  }
}
