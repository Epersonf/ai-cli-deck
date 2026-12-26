import { z } from 'zod';
import type { McpOAuthRecord } from '../domain/mcpOAuth.js';
import type { McpOAuthStore } from './McpOAuthStore.js';
import type { McpAuthorizationServerMetadata } from './mcpOAuthDiscovery.js';

const ClientResponseSchema = z.object({ client_id: z.string().min(1), client_secret: z.string().optional() });

export class McpOAuthClientRegistration {
  constructor(private readonly store: McpOAuthStore, private readonly fetcher: typeof fetch) {}

  async get(
    profile: string,
    name: string,
    issuer: string,
    redirectUri: string,
    metadata: McpAuthorizationServerMetadata,
    device: boolean,
    deviceGrant: string,
    refreshGrant: boolean,
  ): Promise<McpOAuthRecord['client']> {
    const saved = this.store.read(profile, name);
    if (saved?.issuer === issuer && saved.redirectUri === redirectUri) return saved.client;
    const endpoint = metadata.registration_endpoint;
    if (!endpoint) throw new Error('OAuth server does not support dynamic client registration');
    const registration = await this.fetcher(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        redirect_uris: [redirectUri],
        token_endpoint_auth_method: 'none',
        client_name: 'ai-cli-deck',
        grant_types: device ? [deviceGrant] : ['authorization_code', ...(refreshGrant ? ['refresh_token'] : [])],
        response_types: device ? [] : ['code'],
      }),
    });
    if (!registration.ok) throw new Error(`OAuth client registration failed (HTTP ${registration.status})`);
    const registered = ClientResponseSchema.parse(await registration.json());
    return {
      clientId: registered.client_id,
      ...(registered.client_secret ? { clientSecret: registered.client_secret } : {}),
    };
  }
}
