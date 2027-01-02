import { isTailnetAddress } from '@deck/shared';
import { dial, type TailnetRoute } from './dial.js';
import type { SigningKey } from './keys.js';
import { Mux } from './mux.js';
import { initiateLink, type SecureLink } from './secureLink.js';
import { serveWith, type ServeTarget } from './tunnelServe.js';

/** Head start of the local addresses over the tailnet ones. */
const TAILNET_HEAD_START_MS = 1_500;

export interface LinkPoolDeps {
  me: SigningKey;
  /** The port this deck accepts links on, sent so the other side can link back (null: not sharing). */
  myPort(): number | null;
  /** How this deck answers the other's requests; null when it does not share itself. */
  serve(): ServeTarget | null;
  keyOf(id: string): Buffer | null;
  /** Where to try, best first (known addresses, then what the network says now). */
  addressesOf(id: string): Promise<string[]>;
  /** How to dial tailnet addresses; without it only local ones work. */
  tailnet?: TailnetRoute;
  /** This deck's own tailnet address, announced to the other deck so it can reach this one at a distance. */
  myAddr?(): string | null;
  /** A link to `id` is up, reached at `address` (null when it called us); `addr` is the tailnet address the other announced. */
  reached(id: string, address: string | null, port: number | null, addr: string | null): void;
}

/** One open link per paired deck, opened on first use and shared by every request to it. */
export class LinkPool {
  private readonly links = new Map<string, Mux>();
  private readonly opening = new Map<string, Promise<Mux>>();

  constructor(private readonly deps: LinkPoolDeps) {}

  online(id: string): boolean {
    return this.links.has(id);
  }

  get(id: string): Promise<Mux> {
    const open = this.links.get(id);
    if (open && !open.closed) return Promise.resolve(open);
    const pending = this.opening.get(id) ?? this.connect(id);
    this.opening.set(id, pending);
    return pending.finally(() => this.opening.delete(id));
  }

  /** A link the other deck opened to us. */
  adopt(id: string, link: SecureLink, initiator: boolean): Mux {
    const serve = this.deps.serve();
    const mux = new Mux(link, initiator, serve ? serveWith(serve) : null);
    const previous = this.links.get(id);
    this.links.set(id, mux);
    if (previous && previous !== mux && !previous.busy) previous.close('replaced by a newer link');
    mux.onClose(() => {
      if (this.links.get(id) === mux) this.links.delete(id);
    });
    return mux;
  }

  drop(id: string): void {
    this.links.get(id)?.close();
    this.links.delete(id);
  }

  closeAll(): void {
    for (const id of [...this.links.keys()]) this.drop(id);
  }

  /**
   * Local addresses are tried one after the other; the tailnet ones start a moment later in parallel,
   * so a deck at a distance answers without waiting for every local address to time out.
   */
  private async connect(id: string): Promise<Mux> {
    const key = this.deps.keyOf(id);
    if (!key) throw new Error('Not a paired deck');
    const all = await this.deps.addressesOf(id);
    const lanes = [all.filter((a) => !isTailnetAddress(a)), all.filter(isTailnetAddress)];
    if (lanes.every((lane) => lane.length === 0)) throw new Error('No known address for that deck');
    const attempts: Promise<Mux>[] = lanes.map((lane, index) => this.lane(id, key, lane, index === 1 && lanes[0]!.length > 0 ? TAILNET_HEAD_START_MS : 0));
    return firstOf(attempts);
  }

  private async lane(id: string, key: Buffer, addresses: string[], delayMs: number): Promise<Mux> {
    if (addresses.length === 0) throw new Error('No address');
    if (delayMs) await new Promise((resolve) => setTimeout(resolve, delayMs));
    if (this.links.get(id)?.closed === false) return this.links.get(id)!; // the other lane won meanwhile
    let last: unknown = new Error('Cannot reach that deck');
    for (const address of addresses) {
      try {
        const wire = await dial(address, '/link', this.deps.tailnet);
        const link = await initiateLink(wire, this.deps.me, key, this.deps.myPort(), this.deps.myAddr?.() ?? null);
        this.deps.reached(id, address, link.peerPort, link.peerAddr);
        return this.adopt(id, link, true);
      } catch (error) {
        last = error;
      }
    }
    throw last instanceof Error ? last : new Error('Cannot reach that deck');
  }
}

/** Waits for the first attempt that works; fails with the last error when none does. */
function firstOf(attempts: Promise<Mux>[]): Promise<Mux> {
  return new Promise((resolve, reject) => {
    let failed = 0;
    let error: unknown;
    for (const attempt of attempts) {
      attempt.then(resolve, (e: unknown) => {
        error = e;
        failed += 1;
        if (failed === attempts.length) reject(error instanceof Error ? error : new Error('Cannot reach that deck'));
      });
    }
  });
}
