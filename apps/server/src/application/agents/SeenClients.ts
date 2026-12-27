import { OWNER_NAME, DEFAULT_CLIENT_NAME, SEEN_CLIENT_LIMITS, type SeenClient } from '@deck/shared';
import type { SeenClientStore } from '../../domain/agents/SeenClientStore.js';

interface Deps {
  now(): number;
  store: SeenClientStore;
}

/** `lastSeenAt` is only rewritten after this long, so that polling does not write the file on every request. */
const REFRESH_MS = 60_000;
const RESERVED = [OWNER_NAME, DEFAULT_CLIENT_NAME].map((name) => name.toLowerCase());

/** Who uses the Deck without a pairing, remembered by name so they can be listed and tagged. */
export class SeenClients {
  private clients: SeenClient[] = [];
  private writing: Promise<void> = Promise.resolve();

  constructor(private readonly d: Deps) {}

  async restore(): Promise<void> {
    this.clients = await this.d.store.load();
  }

  list(): SeenClient[] {
    return [...this.clients];
  }

  see(declared: string, via: SeenClient['via']): void {
    const name = declared.replace(/[\p{Cc}@]/gu, '').trim().slice(0, SEEN_CLIENT_LIMITS.name);
    if (!name || RESERVED.includes(name.toLowerCase())) return;
    const now = this.d.now();
    const known = this.find(name);
    if (known && known.via === via && now - Date.parse(known.lastSeenAt) < REFRESH_MS) return;
    const at = new Date(now).toISOString();
    const entry: SeenClient = { name: known?.name ?? name, via, firstSeenAt: known?.firstSeenAt ?? at, lastSeenAt: at };
    const others = this.clients.filter((client) => client !== known);
    // Past the limit the one unseen for longest makes room.
    this.clients = [...others, entry].sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt)).slice(0, SEEN_CLIENT_LIMITS.clients);
    void this.persist().catch(() => undefined);
  }

  async forget(name: string): Promise<boolean> {
    const known = this.find(name);
    if (!known) return false;
    this.clients = this.clients.filter((client) => client !== known);
    await this.persist();
    return true;
  }

  private find(name: string): SeenClient | undefined {
    return this.clients.find((client) => client.name.toLowerCase() === name.toLowerCase());
  }

  private persist(): Promise<void> {
    const write = this.writing.then(() => this.d.store.save(this.list()));
    this.writing = write.catch(() => undefined);
    return write;
  }
}
