import type { AgentConfig, AgentRun, AgentSink, AgentSpec, PermissionAnswer, UserInput } from '../../../domain/agent.js';
import { CodexAppServerConnection } from './codexAppServerConnection.js';
import { CodexAppServerSteering } from './codexAppServerSteering.js';
import { CodexAppServerRunControl } from './codexAppServerRunControl.js';
import {
  codexAppServerNotification,
  codexAppServerTurnEvent,
  codexAppServerUsage,
  type AppTurn,
} from './codexAppServerMap.js';
import { friendlyError, newCodexState } from './codexMap.js';
import type { Json } from './codexJson.js';
import { CodexAppServerApproval } from './CodexAppServerApproval.js';

const THREAD_RECREATED = {
  t: 'notice',
  level: 'info',
  text: 'Codex no longer had this conversation saved. A new thread was started with the chat so far.',
} as const;

/** A profile-scoped app-server thread, kept live between turns so user input can steer in flight. */
export class CodexAppServerRun implements AgentRun {
  private connection: CodexAppServerConnection | null = null;
  private turn: AppTurn | null = null;
  private config: AgentConfig;
  private readonly steering: CodexAppServerSteering;
  private readonly control: CodexAppServerRunControl;
  private readonly approvals: CodexAppServerApproval;

  constructor(private readonly spec: AgentSpec, private readonly sink: AgentSink) {
    this.connection = null;
    this.approvals = new CodexAppServerApproval(sink);
    this.steering = new CodexAppServerSteering(sink);
    this.control = new CodexAppServerRunControl(
      () => this.turn !== null,
      () => this.close(),
      () => {
        const connection = this.connection;
        this.connection = null;
        connection?.close();
      },
      () => this.sink.ended(),
      () => this.connection,
      () => this.turn?.id ?? null,
    );
    this.config = {
      model: spec.model,
      mode: spec.mode,
      effort: spec.effort,
      autoCompact: spec.autoCompact ?? null,
    };
  }

  send(input: UserInput): void {
    if (this.control.isDisposed || this.turn) return;
    this.control.beginTurn();
    const turn: AppTurn = {
      id: null,
      state: newCodexState(`${input.id}:`),
      startedAt: Date.now(),
      tokenUsage: null,
      completion: null,
      finishing: false,
    };
    this.turn = turn;
    void this.startTurn(turn, input);
  }

  steer(input: UserInput, accepted: () => void): Promise<boolean> {
    return this.steering.send(
      input,
      accepted,
      () => ({ connection: this.connection, spec: this.spec, config: this.config, turn: this.turn }),
      () => {
        if (this.turn?.completion && this.steering.pending === 0) void this.finishTurn(this.turn);
      },
    );
  }

  private async startTurn(turn: AppTurn, input: UserInput): Promise<void> {
    try {
      const connection = this.ensureConnection();
      if (this.control.isDisposed || this.turn !== turn) return;
      turn.id = (await connection.startTurn(this.config, input)) || turn.id;
      if (!turn.id) throw new Error('Codex app-server returned no active turn id');
      if (this.control.interrupted) this.control.interrupt();
    } catch (error) {
      if (this.turn !== turn || turn.completion) return;
      turn.completion = {
        id: turn.id,
        status: 'failed',
        error: { message: friendlyError(error instanceof Error ? error.message : String(error)) },
      };
      if (this.steering.pending === 0) void this.finishTurn(turn);
    }
  }

  private ensureConnection(): CodexAppServerConnection {
    if (this.connection) return this.connection;
    this.connection = new CodexAppServerConnection(
      this.spec,
      (id) => this.sink.chatId(id),
      (message) => this.receive(message),
      (error) => this.exited(error),
      {
        recovered: () => this.sink.event(THREAD_RECREATED),
        serverRequest: (method, params) => this.approvals.request(method, params),
      },
    );
    return this.connection;
  }

  private receive(message: Json): void {
    const turn = this.turn;
    codexAppServerNotification(message, this.connection?.threadId ?? null, turn, this.sink);
    if (turn?.completion && this.steering.pending === 0) void this.finishTurn(turn);
  }

  private async finishTurn(turn: AppTurn, threadId = this.connection?.threadId ?? null): Promise<void> {
    if (this.turn !== turn || !turn.completion || turn.finishing) return;
    turn.finishing = true;
    const readings = threadId
      ? await codexAppServerUsage(this.spec.env, threadId, turn).catch(() => [])
      : [];
    if (this.turn !== turn || this.control.isDisposed) return;
    readings.forEach((reading) => this.sink.usage(reading));
    const event = codexAppServerTurnEvent(turn, this.control.interrupted);
    this.turn = null;
    if (this.control.finishTurn()) this.close();
    if (event) this.sink.event(event);
  }

  private exited(error: Error): void {
    const threadId = this.connection?.threadId ?? null;
    this.connection = null;
    this.control.markEnded();
    const turn = this.turn;
    if (!turn || turn.completion) return;
    turn.completion = {
      id: turn.id,
      status: this.control.interrupted ? 'interrupted' : 'failed',
      error: { message: friendlyError(error.message) },
    };
    if (this.steering.pending === 0) void this.finishTurn(turn, threadId);
  }

  interrupt(): void {
    if (!this.turn) return;
    this.control.interrupt();
  }

  setConfig(patch: Partial<AgentConfig>): void {
    const restart = patch.autoCompact !== undefined && patch.autoCompact !== this.config.autoCompact;
    this.config = {
      model: patch.model !== undefined ? patch.model : this.config.model,
      mode: patch.mode ?? this.config.mode,
      effort: patch.effort !== undefined ? patch.effort : this.config.effort,
      autoCompact:
        patch.autoCompact !== undefined ? patch.autoCompact : (this.config.autoCompact ?? null),
    };
    if (!restart) return;
    this.control.restartForConfigChange(this.turn !== null);
  }

  answer(permissionId: string, answer: PermissionAnswer): void {
    this.approvals.answer(permissionId, answer);
  }
  stopTask(): void {}

  close(): void {
    this.control.close();
  }
}
