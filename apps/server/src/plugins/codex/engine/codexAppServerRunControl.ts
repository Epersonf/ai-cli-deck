import { IdleTimer } from '../../../infrastructure/agents/idleTimer.js';
import type { CodexAppServerConnection } from './codexAppServerConnection.js';

const IDLE_CLOSE_MS = 15 * 60_000;
const INTERRUPT_GRACE_MS = 3_000;

/** Owns run-level idle expiry, cancellation grace and one-time process cleanup. */
export class CodexAppServerRunControl {
  private readonly idle: IdleTimer;
  private interruptTimer: NodeJS.Timeout | null = null;
  private restartOnIdle = false;
  private disposed = false;
  private ended = false;
  interrupted = false;

  constructor(
    active: () => boolean,
    private readonly closeRun: () => void,
    private readonly closeConnection: () => void,
    private readonly end: () => void,
    private readonly connection: () => CodexAppServerConnection | null,
    private readonly turnId: () => string | null,
  ) {
    this.idle = new IdleTimer(IDLE_CLOSE_MS, active, closeRun);
  }

  get isDisposed(): boolean {
    return this.disposed;
  }

  beginTurn(): void {
    this.idle.clear();
    this.interrupted = false;
  }

  finishTurn(): boolean {
    if (this.interruptTimer) clearTimeout(this.interruptTimer);
    this.interruptTimer = null;
    if (this.restartOnIdle) {
      this.restartOnIdle = false;
      return true;
    }
    this.idle.start();
    return false;
  }

  restartForConfigChange(active: boolean): void {
    if (!active) this.closeRun();
    else this.restartOnIdle = true;
  }

  interrupt(): void {
    this.interrupted = true;
    const turnId = this.turnId();
    if (turnId) void this.connection()?.interrupt(turnId).catch(() => {});
    if (this.interruptTimer) clearTimeout(this.interruptTimer);
    this.interruptTimer = setTimeout(() => this.connection()?.close(), INTERRUPT_GRACE_MS);
    this.interruptTimer.unref();
  }

  markEnded(): void {
    if (this.ended) return;
    this.ended = true;
    this.end();
  }

  close(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.idle.clear();
    if (this.interruptTimer) clearTimeout(this.interruptTimer);
    this.interruptTimer = null;
    this.closeConnection();
    this.markEnded();
  }
}
