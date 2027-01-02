import type { Head } from './frameCipher.js';
import type { SecureLink } from './channel.js';

/** Unsent bytes above which a sender waits (keeps memory flat on a slow link). */
const HIGH_WATER = 1 << 20;
/** Unsent bytes at which a live socket (a terminal) is cut off: it reconnects to a fresh screen. */
const OVERLOAD = 8 << 20;
const PING_MS = 15_000;
const DEAD_MS = 45_000;
const IDLE_CLOSE_MS = 30_000;

export interface StreamHandler {
  frame(head: Head, body: Buffer): void;
  /** The link went away (or the other side aborted) before the stream ended. */
  drop(reason: string): void;
}

/** Streams over one secure link: HTTP requests and WebSockets, either direction, each with an id. */
export class Mux {
  private readonly streams = new Map<number, StreamHandler>();
  private nextId: number;
  private lastPong = Date.now();
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private idleTimer: ReturnType<typeof setTimeout> | null = null;
  private closeListeners: (() => void)[] = [];
  closed = false;

  constructor(
    readonly link: SecureLink,
    initiator: boolean,
    private readonly serve: ((mux: Mux, head: Head) => void) | null,
  ) {
    this.nextId = initiator ? 1 : 2; // never the same id from both sides
    link.onFrame((head, body) => this.dispatch(head, body));
    link.onClose((code) => this.shut(`the connection closed (code ${code})`));
    this.sleep();
  }

  open(handler: StreamHandler): number {
    this.wake();
    const id = this.nextId;
    this.nextId += 2;
    this.streams.set(id, handler);
    return id;
  }

  /** Registers the handler of a stream the other side opened. */
  adopt(id: number, handler: StreamHandler): void {
    this.wake();
    this.streams.set(id, handler);
  }

  end(id: number): void {
    this.streams.delete(id);
    if (this.streams.size === 0) this.sleep();
  }

  send(head: Head, body?: Uint8Array): void {
    if (this.closed) return;
    if (typeof head.s === 'number' && this.streams.has(head.s)) this.wake();
    this.link.send(head, body);
  }

  /** Resolves once the link has room for more (or is gone). */
  async drain(): Promise<void> {
    while (!this.closed && this.link.buffered() > HIGH_WATER) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  }

  get overloaded(): boolean {
    return this.link.buffered() > OVERLOAD;
  }

  get busy(): boolean {
    return this.streams.size > 0;
  }

  onClose(listener: () => void): void {
    if (this.closed) listener();
    else this.closeListeners.push(listener);
  }

  /** Ends the link; `reason` is what the requests it cuts off report. */
  close(reason = 'this deck ended it'): void {
    this.clearTimers();
    this.link.close();
    this.shut(reason);
  }

  private dispatch(head: Head, body: Buffer): void {
    if (head.k === 'ping') return this.send({ k: 'pong' });
    if (head.k === 'pong') return void (this.lastPong = Date.now());
    if (head.k === 'req' || head.k === 'wso') {
      this.wake();
      if (this.serve) return this.serve(this, head);
      this.send({ k: 'x', s: head.s, msg: 'This deck does not serve requests' });
      this.sleep();
      return;
    }
    const handler = typeof head.s === 'number' ? this.streams.get(head.s) : undefined;
    handler?.frame(head, body);
  }

  private heartbeat(): void {
    if (Date.now() - this.lastPong > DEAD_MS) return this.close(`no reply to ping for ${DEAD_MS / 1000} s`);
    this.send({ k: 'ping' });
  }

  private wake(): void {
    if (this.closed) return;
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleTimer = null;
    if (this.heartbeatTimer) return;
    this.heartbeatTimer = setInterval(() => this.heartbeat(), PING_MS);
    this.heartbeatTimer.unref?.();
  }

  private sleep(): void {
    if (this.streams.size > 0 || this.closed) return;
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = null;
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => this.close(`idle for ${IDLE_CLOSE_MS / 1000} s`), IDLE_CLOSE_MS);
    this.idleTimer.unref?.();
  }

  private clearTimers(): void {
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.heartbeatTimer = null;
    this.idleTimer = null;
  }

  private shut(reason: string): void {
    if (this.closed) return;
    this.closed = true;
    this.clearTimers();
    for (const handler of this.streams.values()) handler.drop(`The link to the other deck closed: ${reason}`);
    this.streams.clear();
    this.closeListeners.splice(0).forEach((listener) => listener());
  }
}
