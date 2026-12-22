/** A listing slower than this (milliseconds) is written to the crash journal's recent events. */
export const SLOW_LISTING_MS = 3000;

export interface ListingTimer { done(outcome: string): void }

/**
 * Notes slow file listings. A Files screen that keeps loading often comes right before the server goes
 * down, so the journal keeps route, duration and result (never paths or file contents).
 */
export class ListingWatch {
  constructor(
    private readonly note: (line: string) => void,
    private readonly thresholdMs = SLOW_LISTING_MS,
  ) {}

  start(route: string): ListingTimer {
    const began = Date.now();
    let ended = false;
    const stamp = (): string => new Date().toISOString();
    const pending = setTimeout(() => this.note(`${stamp()} listing-slow ${route} pending>${this.thresholdMs}ms`), this.thresholdMs);
    pending.unref();
    return {
      done: (outcome) => {
        if (ended) return;
        ended = true;
        clearTimeout(pending);
        const took = Date.now() - began;
        if (took >= this.thresholdMs) this.note(`${stamp()} listing-slow ${route} ${took}ms ${outcome}`);
      },
    };
  }
}
