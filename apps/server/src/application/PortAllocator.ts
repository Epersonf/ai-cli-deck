import { DeckError } from '../domain/errors.js';

export interface PortRange {
  min: number;
  max: number;
}

/** Hands out one free port per session from a configured range. */
export class PortAllocator {
  private readonly taken = new Set<number>();
  private nextCandidate: number;

  constructor(
    private readonly range: PortRange,
    private readonly isFree: (port: number) => Promise<boolean>,
  ) {
    this.nextCandidate = range.min;
  }

  reserve(port: number): void {
    this.taken.add(port);
  }

  release(port: number): void {
    this.taken.delete(port);
  }

  async allocate(): Promise<number> {
    const count = this.range.max - this.range.min + 1;
    const start = this.nextCandidate - this.range.min;
    for (let offset = 0; offset < count; offset += 1) {
      const port = this.range.min + ((start + offset) % count);
      if (this.taken.has(port)) continue;
      this.taken.add(port);
      if (await this.isFree(port)) {
        this.nextCandidate = port === this.range.max ? this.range.min : port + 1;
        return port;
      }
      this.taken.delete(port);
    }
    throw new DeckError('unavailable', 'No free preview port left in the configured range');
  }
}
