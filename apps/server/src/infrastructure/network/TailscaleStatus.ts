import { DEFAULT_PEER_PORT } from '@deck/shared';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { TailnetLinkStatus } from './TailnetLinkStatus.js';
import { connect } from 'node:tls';
import { socks5Connect, type SocksProxy } from './socks5.js';
import { confirmLink } from './confirmLink.js';
import { TailnetSelfCheck } from './TailnetSelfCheck.js';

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
  private helperUnavailableSince: number | null = null;
  private lastStatus: TailnetLinkStatus | null = null;
  private pendingRead: Promise<TailnetLinkStatus> | null = null;
  private readonly selfCheck = new TailnetSelfCheck(async (host) => {
    const proxy = await this.socks();
    if (!proxy) throw new Error('tailnet node has no SOCKS proxy yet');
    return connect({ socket: await socks5Connect(proxy, host, 443, 4000), servername: host });
  });

  constructor(
    private readonly controlUrl = 'http://127.0.0.1:7843',
    private readonly secret = tailnetSecretFromEnv(),
    private readonly hostFile: string | null = null,
  ) {}

  async restore(): Promise<void> {
    if (!this.hostFile) return;
    try {
      const host = (await readFile(this.hostFile, 'utf8')).trim().toLowerCase();
      if (MAGIC_DNS.test(host)) this.hostname = this.peerHost = host;
    } catch { /* No saved MagicDNS name yet. */ }
  }

  /** The secret shared with the helper; it signs the node identity the helper attaches to tailnet requests. */
  get helperSecret(): string {
    return this.secret;
  }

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

  read(): Promise<TailnetLinkStatus> {
    if (this.pendingRead) return this.pendingRead;
    const pending = this.readOnce().then((status) => confirmLink(status, this.hostname, (host) => this.selfCheck.answers(host))).finally(() => {
      if (this.pendingRead === pending) this.pendingRead = null;
    });
    this.pendingRead = pending;
    return pending;
  }

  private async readOnce(): Promise<TailnetLinkStatus> {
    try {
      const response = await fetch(`${this.controlUrl}/status`, { headers: this.headers(), signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('Local tsnet status failed');
      this.helperUnavailableSince = null;
      return await this.normalize(await response.json() as TailnetLinkStatus);
    } catch (error) {
      this.helperUnavailableSince ??= Date.now();
      const cause = error instanceof Error ? error.message : String(error);
      const timedOut = error instanceof Error && (error.name === 'TimeoutError' || /timed? ?out|signal timed out|aborted due to timeout/i.test(cause));
      const elapsedMs = Date.now() - this.helperUnavailableSince;
      if (this.lastStatus && elapsedMs < 30_000) {
        return {
          ...this.lastStatus,
          url: this.hostname ? `https://${this.hostname}` : this.lastStatus.url,
          cause: timedOut
            ? 'Tailscale status update took too long; keeping the last confirmed state and retrying.'
            : `Tailscale status check failed; keeping the last confirmed state: ${cause}`,
          stage: 'status-check-delayed',
          elapsedMs,
        };
      }
      return {
        state: 'unavailable',
        url: this.hostname ? `https://${this.hostname}` : null,
        loginUrl: null,
        cause: timedOut
          ? 'Tailscale helper status checks are taking too long; automatic recovery is being checked.'
          : `Tailscale helper unavailable: ${cause}`,
        stage: this.lastStatus ? 'helper-restarting' : 'helper-starting',
        elapsedMs,
      };
    }
  }

  async enable(): Promise<TailnetLinkStatus> {
    return await this.normalize(await this.control('POST', '/start'));
  }

  async reconnect(): Promise<TailnetLinkStatus> {
    return await this.normalize(await this.control('POST', '/restart'));
  }

  /** Forgets this Tailscale account and starts a new login so another account can be used. */
  async switchAccount(): Promise<TailnetLinkStatus> {
    this.lastStatus = null;
    this.hostname = this.peerHost = null;
    return await this.normalize(await this.control('POST', '/logout'));
  }

  async disable(): Promise<TailnetLinkStatus> {
    return await this.normalize(await this.control('POST', '/stop'));
  }

  private async control(method: string, path: string): Promise<TailnetLinkStatus> {
    const response = await fetch(`${this.controlUrl}${path}`, { method, headers: this.headers(), signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error('Local tsnet control failed');
    return await response.json() as TailnetLinkStatus;
  }

  private async normalize(status: TailnetLinkStatus): Promise<TailnetLinkStatus> {
    const raw = (status as { host?: string | null }).host?.toLowerCase().replace(/\.$/, '') ?? null;
    const urlHost = status.url ? new URL(status.url).hostname.toLowerCase() : null;
    const candidate = (urlHost && MAGIC_DNS.test(urlHost) ? urlHost : raw && MAGIC_DNS.test(raw) ? raw : null);
    if (status.state === 'disabled') {
      this.hostname = this.peerHost = null;
      if (this.hostFile) await unlink(this.hostFile).catch(() => undefined);
    } else if (candidate) {
      this.hostname = this.peerHost = candidate;
      if (this.hostFile) await this.saveHost(candidate);
    }
    const { host: _host, ...rest } = status as TailnetLinkStatus & { host?: unknown };
    this.lastStatus = { ...rest, url: this.hostname ? `https://${this.hostname}` : null };
    return this.lastStatus;
  }

  private async saveHost(host: string): Promise<void> {
    if (!this.hostFile) return;
    await mkdir(dirname(this.hostFile), { recursive: true });
    const temporary = `${this.hostFile}.${randomUUID()}.tmp`;
    await writeFile(temporary, `${host}\n`, { mode: 0o600 });
    await rename(temporary, this.hostFile);
  }
}
