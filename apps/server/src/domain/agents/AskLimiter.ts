import { AskRefused } from './AskRefused.js';

const WINDOW_MS = 60 * 60_000;
const MAX_ASKS_PER_WINDOW = 5;

/** Caps how often one node may ask to pair. */
export class AskLimiter {
  private readonly history = new Map<string, number[]>();

  constructor(private readonly now: () => number) {}

  /** Counts an ask from the node, or refuses with 429 when it asked too often within the hour. */
  take(nodeId: string): void {
    const recent = (this.history.get(nodeId) ?? []).filter((at) => at > this.now() - WINDOW_MS);
    if (recent.length >= MAX_ASKS_PER_WINDOW) throw new AskRefused(429, 'Too many pairing requests from this node; try later');
    this.history.set(nodeId, [...recent, this.now()]);
  }
}
