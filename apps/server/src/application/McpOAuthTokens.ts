import type { McpOAuthRecord } from '../domain/mcpOAuth.js';
import type { McpOAuthStore } from './McpOAuthStore.js';
import { mcpOAuthTokens } from './mcpOAuthValues.js';
import { McpOAuthTokenExchange } from './McpOAuthTokenExchange.js';
import { McpOAuthRefresh } from './McpOAuthRefresh.js';

export type McpOAuthState = 'none' | 'required' | 'pending' | 'authenticated';

export class McpOAuthTokens {
  private readonly exchange: McpOAuthTokenExchange;
  private readonly refresh: McpOAuthRefresh;

  constructor(
    private readonly store: McpOAuthStore,
    private readonly fetcher: typeof fetch,
    private readonly now: () => number,
  ) {
    this.exchange = new McpOAuthTokenExchange(fetcher, now);
    this.refresh = new McpOAuthRefresh(store, this.exchange, now);
  }

  authState(profile: string, name: string): McpOAuthState {
    const record = this.store.read(profile, name);
    if (!record) return 'none';
    if (record.flow) return record.status === 'required' ? 'required' : 'pending';
    if (!record.tokens || record.status !== 'authenticated') return 'required';
    return record.tokens.expiresAt && record.tokens.expiresAt <= this.now() ? 'required' : 'authenticated';
  }

  async status(profile: string, name: string): Promise<McpOAuthState> {
    const record = this.store.read(profile, name);
    if (!record) return 'none';
    if (record.flow?.kind === 'device') return this.poll(record);
    if (record.flow?.kind === 'code') {
      if (record.flow.expiresAt > this.now()) return 'pending';
      await this.store.write({ ...record, flow: undefined, status: 'required' });
      return 'required';
    }
    if (!record.tokens) return 'required';
    const expiresAt = record.tokens.expiresAt;
    if (!expiresAt || expiresAt > this.now() + 300_000) return 'authenticated';
    if (!record.tokens.refreshToken) {
      await this.store.write({ ...record, status: 'required' });
      return 'required';
    }
    return this.refresh.record(record);
  }

  async callback(profile: string, name: string, code: string, state: string): Promise<void> {
    const record = this.store.read(profile, name);
    const flow = record?.flow;
    if (!record || flow?.kind !== 'code' || flow.state !== state || flow.expiresAt <= this.now())
      throw new Error('OAuth callback expired or did not match');
    const form = new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: record.client.clientId,
      code,
      code_verifier: flow.codeVerifier,
      redirect_uri: record.redirectUri,
      resource: record.resource,
    });
    if (record.client.clientSecret) form.set('client_secret', record.client.clientSecret);
    const tokens = await this.exchange.exchange(record, form);
    await this.store.write({ ...record, flow: undefined, tokens, status: 'authenticated' });
  }

  async refreshExpiring(): Promise<void> {
    await this.refresh.expiring();
  }

  async refreshNow(profile: string, name: string): Promise<McpOAuthState> {
    return this.refresh.nowFor(profile, name);
  }

  async requireLogin(profile: string, name: string): Promise<void> {
    const record = this.store.read(profile, name);
    if (record) await this.store.write({ ...record, status: 'required' });
  }

  private async poll(record: McpOAuthRecord): Promise<McpOAuthState> {
    const flow = record.flow;
    if (flow?.kind !== 'device') return 'required';
    const now = this.now();
    if (flow.expiresAt <= now) {
      await this.store.write({ ...record, flow: undefined, status: 'required' });
      return 'required';
    }
    if (flow.pollAt > now) return 'pending';
    const form = new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
      client_id: record.client.clientId,
      device_code: flow.deviceCode,
      resource: record.resource,
    });
    const response = await this.fetcher(record.metadata.tokenEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
      redirect: 'error',
    });
    const result: unknown = await response.json().catch(() => ({}));
    const error = this.oauthError(result);
    if (error === 'authorization_pending' || error === 'slow_down') {
      const interval = flow.interval + (error === 'slow_down' ? 5 : 0);
      await this.store.write({ ...record, flow: { ...flow, interval, pollAt: now + interval * 1000 } });
      return 'pending';
    }
    if (!response.ok) {
      await this.store.write({ ...record, flow: undefined, status: 'required' });
      return 'required';
    }
    const tokens = mcpOAuthTokens(result, now);
    if (!tokens) {
      await this.store.write({ ...record, flow: undefined, status: 'required' });
      return 'required';
    }
    await this.store.write({ ...record, flow: undefined, tokens, status: 'authenticated' });
    return 'authenticated';
  }

  private oauthError(value: unknown): string | undefined {
    if (typeof value !== 'object' || value === null || !('error' in value)) return undefined;
    return typeof value.error === 'string' ? value.error : undefined;
  }
}
