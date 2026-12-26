import { z } from 'zod';
import type { McpServers } from './McpServers.js';
import type { McpOAuthStore } from './McpOAuthStore.js';
import { discoverMcpOAuth, type McpAuthorizationServerMetadata } from './mcpOAuthDiscovery.js';
import { isSafeMcpOAuthUrl } from './isSafeMcpOAuthUrl.js';
import { mcpOAuthResourceMetadataUrl } from './mcpOAuthResourceMetadataUrl.js';
import { McpOAuthClientRegistration } from './McpOAuthClientRegistration.js';
import { McpOAuthCodeFlow } from './McpOAuthCodeFlow.js';
import type { McpOAuthRecord } from '../domain/mcpOAuth.js';

const DeviceResponseSchema = z.object({
  device_code: z.string().min(1),
  user_code: z.string().optional(),
  verification_uri: z.string().url(),
  verification_uri_complete: z.string().url().optional(),
  interval: z.number().positive().optional(),
  expires_in: z.number().positive().optional(),
});

export type McpOAuthLoginResult =
  | { status: 'none' | 'authenticated' }
  | { status: 'pending'; authorizationUrl: string; userCode?: string };

export class McpOAuthFlow {
  private readonly clients: McpOAuthClientRegistration;
  private readonly codes: McpOAuthCodeFlow;

  constructor(
    private readonly servers: McpServers,
    private readonly store: McpOAuthStore,
    private readonly fetcher: typeof fetch,
    private readonly now: () => number,
  ) {
    this.clients = new McpOAuthClientRegistration(store, fetcher);
    this.codes = new McpOAuthCodeFlow(store, now);
  }

  async start(profile: string, name: string, redirectUri: string): Promise<McpOAuthLoginResult> {
    if (!isSafeMcpOAuthUrl(redirectUri)) throw new Error('OAuth callback must use HTTPS or local HTTP');
    const server = await this.servers.get(profile, name);
    if (!server || server.type === 'stdio') throw new Error('MCP server is unavailable');
    const challenge = await this.challenge(server.url, server.headers);
    if (challenge.status !== 401) {
      const saved = this.store.read(profile, name);
      return { status: saved?.status === 'authenticated' ? 'authenticated' : 'none' };
    }
    const resourceMetadataUrl = mcpOAuthResourceMetadataUrl(challenge.headers.get('www-authenticate') ?? undefined);
    const discovered = await discoverMcpOAuth(server.url, resourceMetadataUrl, this.fetcher);
    if (new URL(discovered.resource).href !== new URL(server.url).href)
      throw new Error('OAuth metadata identifies a different MCP resource');
    const metadata = discovered.metadata;
    const deviceGrant = 'urn:ietf:params:oauth:grant-type:device_code';
    const device = Boolean(metadata.device_authorization_endpoint && (metadata.grant_types_supported?.includes(deviceGrant) || !metadata.grant_types_supported?.length));
    const code = Boolean(metadata.authorization_endpoint && (metadata.response_types_supported?.includes('code') || metadata.grant_types_supported?.includes('authorization_code')));
    if (!device && !code) throw new Error('OAuth server offers no supported device or authorization-code flow');
    const client = await this.clients.get(
      profile,
      name,
      discovered.issuer,
      redirectUri,
      metadata,
      device,
      deviceGrant,
      metadata.grant_types_supported.includes('refresh_token'),
    );
    const base: McpOAuthRecord = {
      profile,
      name,
      resource: discovered.resource,
      issuer: discovered.issuer,
      metadata: {
        ...(metadata.authorization_endpoint ? { authorizationEndpoint: metadata.authorization_endpoint } : {}),
        ...(metadata.device_authorization_endpoint ? { deviceAuthorizationEndpoint: metadata.device_authorization_endpoint } : {}),
        tokenEndpoint: metadata.token_endpoint,
        ...(metadata.registration_endpoint ? { registrationEndpoint: metadata.registration_endpoint } : {}),
        grantTypesSupported: metadata.grant_types_supported ?? [],
        responseTypesSupported: metadata.response_types_supported ?? [],
        scopesSupported: metadata.scopes_supported ?? [],
      },
      client,
      redirectUri,
      status: 'pending',
      ...(this.store.read(profile, name)?.tokens ? { tokens: this.store.read(profile, name)?.tokens } : {}),
    };
    if (device) return this.device(base, metadata);
    return this.codes.start(base, metadata);
  }

  async authorized(profile: string, name: string): Promise<boolean | null> {
    const server = await this.servers.get(profile, name);
    const record = this.store.read(profile, name);
    const token = record?.tokens;
    if (!server || server.type === 'stdio' || !token) return null;
    const headers = { ...server.headers };
    for (const key of Object.keys(headers)) if (key.toLowerCase() === 'authorization') delete headers[key];
    headers['Authorization'] = `${token.tokenType} ${token.accessToken}`;
    const response = await this.challenge(server.url, headers);
    if (response.status === 401) return false;
    return response.status >= 200 && response.status < 300 ? true : null;
  }

  private async challenge(url: string, headers: Record<string, string>): Promise<Response> {
    const response = await this.fetcher(url, {
      method: 'POST',
      headers: { ...headers, Accept: 'application/json, text/event-stream', 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 'deck-oauth-probe', method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'ai-cli-deck', version: '0.1.0' } } }),
      redirect: 'error',
    });
    await response.body?.cancel();
    return response;
  }

  private async device(base: McpOAuthRecord, metadata: McpAuthorizationServerMetadata): Promise<McpOAuthLoginResult> {
    const endpoint = metadata.device_authorization_endpoint;
    if (!endpoint) throw new Error('OAuth device endpoint is unavailable');
    const body = new URLSearchParams({ client_id: base.client.clientId, resource: base.resource });
    const scope = base.metadata.scopesSupported.join(' ');
    if (scope) body.set('scope', scope);
    const response = await this.fetcher(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    if (!response.ok) throw new Error(`OAuth device authorization failed (HTTP ${response.status})`);
    const result = DeviceResponseSchema.parse(await response.json());
    if (!isSafeMcpOAuthUrl(result.verification_uri) || (result.verification_uri_complete && !isSafeMcpOAuthUrl(result.verification_uri_complete)))
      throw new Error('OAuth verification URL must use HTTPS or local HTTP');
    const now = this.now();
    const flow: McpOAuthRecord['flow'] = {
      kind: 'device',
      deviceCode: result.device_code,
      verificationUrl: result.verification_uri_complete ?? result.verification_uri,
      ...(result.user_code ? { userCode: result.user_code } : {}),
      interval: result.interval ?? 5,
      pollAt: now + (result.interval ?? 5) * 1000,
      expiresAt: now + (result.expires_in ?? 600) * 1000,
    };
    await this.store.write({ ...base, flow });
    return { status: 'pending', authorizationUrl: flow.verificationUrl, ...(flow.userCode ? { userCode: flow.userCode } : {}) };
  }

}
