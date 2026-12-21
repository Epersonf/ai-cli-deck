import { DEFAULT_PEER_PORT } from '@deck/shared';
import type { TailnetLinkStatus } from './TailnetLinkStatus.js';
import type { SocksProxy } from './socks5.js';

const MAGIC_DNS = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+ts\.net$/;

/** Takes the helper's control secret out of the environment, so no terminal session inherits it. */
export function tailnetSecretFromEnv(env: NodeJS.ProcessEnv = process.env): string {
  const secret = env['DECK_TAILNET_SECRET'] ?? '';
  delete env['DECK_TAILNET_SECRET'];
  return secret;
}

/** Controls the bundled local tsnet helper and exposes its exact MagicDNS host. */
export class TailscaleStatus {
  private hostname: string | null = null;
  private peerHost: string | null = null;

  constructor(
    private readonly controlUrl = 'http://127.0.0.1:7843',
    private readonly secret = tailnetSecretFromEnv(),
  ) {}

  /** This deck's MagicDNS name once the tailnet node is up (even before HTTPS is enabled). */
  get host(): string | null {
    return this.peerHost;
  }

  /** The address other decks use to pair with or link to this one over the tailnet. */
  peerAddress(): string | null {
    return this.peerHost ? `${this.peerHost}:${DEFAULT_PEER_PORT}` : null;
  }

  /** Where to dial other tailnet devices from; null when the node is not connected. */
  async socks(): Promise<SocksProxy | null> {
    if (!this.peerHost) return null;
    try {
      const response = await fetch(`${this.controlUrl}/socks`, { headers: this.headers(), signal: AbortSignal.timeout(2500) });
      if (!response.ok) return null;
      const body = await response.json() as { address?: string; user?: string; password?: string };
      const [host, port] = (body.address ?? '').split(':');
      if (!host || !port || !body.user || !body.password) return null;
      return { host, port: Number(port), user: body.user, password: body.password };
    } catch {
      return null;
    }
  }

  private headers(): Record<string, string> {
    return this.secret ? { Authorization: `Bearer ${this.secret}` } : {};
  }

  get allowedHostname(): string | null {
    return this.hostname;
  }

  async read(): Promise<TailnetLinkStatus> {
    try {
      const response = await fetch(`${this.controlUrl}/status`, { headers: this.headers(), signal: AbortSignal.timeout(2500) });
      if (!response.ok) throw new Error('Local tsnet status failed');
      return this.normalize(await response.json() as TailnetLinkStatus);
    } catch {
      this.hostname = null;
      this.peerHost = null;
      return { state: 'unavailable', url: null, loginUrl: null };
    }
  }

  async enable(): Promise<TailnetLinkStatus> {
    return this.normalize(await this.control('POST', '/start'));
  }

  async disable(): Promise<TailnetLinkStatus> {
    return this.normalize(await this.control('POST', '/stop'));
  }

  private async control(method: string, path: string): Promise<TailnetLinkStatus> {
    const response = await fetch(`${this.controlUrl}${path}`, { method, headers: this.headers(), signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error('Local tsnet control failed');
    return await response.json() as TailnetLinkStatus;
  }

  private normalize(status: TailnetLinkStatus): TailnetLinkStatus {
    const raw = (status as { host?: string | null }).host?.toLowerCase().replace(/\.$/, '') ?? null;
    this.peerHost = raw && MAGIC_DNS.test(raw) ? raw : null;
    const hostname = status.url ? new URL(status.url).hostname.toLowerCase() : null;
    this.hostname = hostname && MAGIC_DNS.test(hostname) ? hostname : null;
    const { host: _host, ...rest } = status as TailnetLinkStatus & { host?: unknown };
    return { ...rest, url: this.hostname ? `https://${this.hostname}` : null };
  }
}
