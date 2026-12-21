import type { TailnetLinkStatus } from './TailnetLinkStatus.js';

/** Controls the bundled local tsnet helper and exposes its exact MagicDNS host. */
export class TailscaleStatus {
  private hostname: string | null = null;

  constructor(private readonly controlUrl = 'http://127.0.0.1:7843') {}

  get allowedHostname(): string | null {
    return this.hostname;
  }

  async read(): Promise<TailnetLinkStatus> {
    try {
      const response = await fetch(`${this.controlUrl}/status`, { signal: AbortSignal.timeout(2500) });
      if (!response.ok) throw new Error('Local tsnet status failed');
      return this.normalize(await response.json() as TailnetLinkStatus);
    } catch {
      this.hostname = null;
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
    const response = await fetch(`${this.controlUrl}${path}`, { method, signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error('Local tsnet control failed');
    return await response.json() as TailnetLinkStatus;
  }

  private normalize(status: TailnetLinkStatus): TailnetLinkStatus {
    const hostname = status.url ? new URL(status.url).hostname.toLowerCase() : null;
    this.hostname = hostname && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+ts\.net$/.test(hostname) ? hostname : null;
    return { ...status, url: this.hostname ? `https://${this.hostname}` : null };
  }
}
