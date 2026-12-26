import type { McpOAuthRecord } from '../domain/mcpOAuth.js';
import { mcpOAuthTokens } from './mcpOAuthValues.js';

export class McpOAuthTokenExchange {
  constructor(private readonly fetcher: typeof fetch, private readonly now: () => number) {}

  async exchange(record: McpOAuthRecord, form: URLSearchParams): Promise<NonNullable<McpOAuthRecord['tokens']>> {
    const response = await this.fetcher(record.metadata.tokenEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
      redirect: 'error',
    });
    if (!response.ok) throw new Error(`OAuth token request failed (HTTP ${response.status})`);
    const tokens = mcpOAuthTokens(await response.json(), this.now());
    if (!tokens) throw new Error('OAuth server returned no access token');
    return tokens;
  }
}
