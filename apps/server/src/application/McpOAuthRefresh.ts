import type { McpOAuthRecord } from '../domain/mcpOAuth.js';
import type { McpOAuthStore } from './McpOAuthStore.js';
import type { McpOAuthState } from './McpOAuthTokens.js';
import { McpOAuthTokenExchange } from './McpOAuthTokenExchange.js';

export class McpOAuthRefresh {
  constructor(
    private readonly store: McpOAuthStore,
    private readonly exchange: McpOAuthTokenExchange,
    private readonly now: () => number,
  ) {}

  async expiring(): Promise<void> {
    await Promise.all(this.store.all().map(async (record) => {
      if (record.tokens?.refreshToken && record.tokens.expiresAt && record.tokens.expiresAt <= this.now() + 300_000)
        await this.record(record);
    }));
  }

  async nowFor(profile: string, name: string): Promise<McpOAuthState> {
    const record = this.store.read(profile, name);
    if (!record?.tokens?.refreshToken) {
      if (record) await this.store.write({ ...record, status: 'required' });
      return 'required';
    }
    return this.record(record);
  }

  async record(record: McpOAuthRecord): Promise<McpOAuthState> {
    const refreshToken = record.tokens?.refreshToken;
    if (!refreshToken) return 'required';
    const form = new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: record.client.clientId,
      refresh_token: refreshToken,
      resource: record.resource,
    });
    if (record.client.clientSecret) form.set('client_secret', record.client.clientSecret);
    try {
      const tokens = await this.exchange.exchange(record, form);
      await this.store.write({
        ...record,
        tokens: { ...tokens, refreshToken: tokens.refreshToken ?? refreshToken },
        status: 'authenticated',
      });
      return 'authenticated';
    } catch {
      await this.store.write({ ...record, status: 'required' });
      return 'required';
    }
  }
}
