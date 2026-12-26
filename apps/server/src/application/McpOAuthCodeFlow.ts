import { createHash, randomBytes } from 'node:crypto';
import type { McpOAuthRecord } from '../domain/mcpOAuth.js';
import type { McpOAuthStore } from './McpOAuthStore.js';
import type { McpOAuthLoginResult } from './McpOAuthFlow.js';
import type { McpAuthorizationServerMetadata } from './mcpOAuthDiscovery.js';

export class McpOAuthCodeFlow {
  constructor(private readonly store: McpOAuthStore, private readonly now: () => number) {}

  async start(base: McpOAuthRecord, metadata: McpAuthorizationServerMetadata): Promise<McpOAuthLoginResult> {
    if (!metadata.authorization_endpoint) throw new Error('OAuth authorization endpoint is unavailable');
    if (metadata.code_challenge_methods_supported && !metadata.code_challenge_methods_supported.includes('S256'))
      throw new Error('OAuth server does not support PKCE S256');
    const state = randomBytes(32).toString('base64url');
    const codeVerifier = randomBytes(32).toString('base64url');
    const codeChallenge = createHash('sha256').update(codeVerifier).digest('base64url');
    const authorizationUrl = new URL(metadata.authorization_endpoint);
    authorizationUrl.searchParams.set('response_type', 'code');
    authorizationUrl.searchParams.set('client_id', base.client.clientId);
    authorizationUrl.searchParams.set('redirect_uri', base.redirectUri);
    authorizationUrl.searchParams.set('code_challenge', codeChallenge);
    authorizationUrl.searchParams.set('code_challenge_method', 'S256');
    authorizationUrl.searchParams.set('resource', base.resource);
    authorizationUrl.searchParams.set('state', state);
    const scope = base.metadata.scopesSupported.join(' ');
    if (scope) authorizationUrl.searchParams.set('scope', scope);
    await this.store.write({ ...base, flow: { kind: 'code', state, codeVerifier, expiresAt: this.now() + 600_000 } });
    return { status: 'pending', authorizationUrl: authorizationUrl.toString() };
  }
}
