import { DeckError } from '../domain/errors.js';

export interface PortRange {
  min: number;
  max: number;
}

/** Reserves one free server port briefly from a configured range. */
export class PortAllocator {
  private readonly leases = new Map<number, { token: symbol; expiresAt: number }>();
  private nextCandidate: number;

  constructor(
    private readonly range: PortRange,
    private readonly isFree: (port: number) => Promise<boolean>,
    private readonly now: () => number = Date.now,
    private readonly leaseMs = 30_000,
  ) {
    this.nextCandidate = range.min;
  }

  private expireLeases(): void {
    for (const [port, lease] of this.leases) {
      if (lease.expiresAt <= this.now()) this.leases.delete(port);
    }
  }

  async allocate(): Promise<number> {
    this.expireLeases();
    const count = this.range.max - this.range.min + 1;
    const start = this.nextCandidate - this.range.min;
    for (let offset = 0; offset < count; offset += 1) {
      const port = this.range.min + ((start + offset) % count);
      if (this.leases.has(port)) continue;
      const token = Symbol();
      this.leases.set(port, { token, expiresAt: this.now() + this.leaseMs });
      if (await this.isFree(port)) {
        const lease = this.leases.get(port);
        if (!lease || lease.token !== token || lease.expiresAt <= this.now()) {
          if (lease?.token === token) this.leases.delete(port);
          continue;
        }
        this.nextCandidate = port === this.range.max ? this.range.min : port + 1;
        return port;
      }
      if (this.leases.get(port)?.token === token) this.leases.delete(port);
    }
    throw new DeckError('unavailable', 'No free server port left in the configured range');
  }
}
