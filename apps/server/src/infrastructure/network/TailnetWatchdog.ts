import type { TailnetControl } from './TailnetControl.js';
import type { TailnetLinkStatus } from './TailnetLinkStatus.js';

const DOWN: ReadonlySet<TailnetLinkStatus['state']> = new Set(['unavailable', 'not-connected', 'serve-inactive', 'error']);

export interface WatchdogTimings {
  /** How long the link must stay down before a reconnect is attempted. */
  graceMs: number;
  /** Minimum gap between two reconnect attempts of the same outage. */
  retryMs: number;
}

/** Brings a dropped tailnet link back by itself, measuring how long each heal takes. */
export class TailnetWatchdog {
  lastHealMs: number | null = null;
  private downSince: number | null = null;
  private lastAttempt = Number.NEGATIVE_INFINITY;

  constructor(
    private readonly control: TailnetControl,
    private readonly now: () => number = Date.now,
    private readonly timings: WatchdogTimings = { graceMs: 20_000, retryMs: 30_000 },
  ) {}

  async tick(): Promise<void> {
    const { state } = await this.control.read();
    if (!DOWN.has(state)) {
      if (state === 'ready' && this.downSince !== null) this.lastHealMs = this.now() - this.downSince;
      // A node that is starting is still mid-outage; only a settled state ends it.
      if (state === 'ready' || state === 'disabled') this.downSince = null;
      return;
    }
    const at = this.now();
    this.downSince ??= at;
    if (at - this.downSince < this.timings.graceMs || at - this.lastAttempt < this.timings.retryMs) return;
    this.lastAttempt = at;
    await this.control.reconnect().catch(() => undefined);
  }
}
