import { discoverOAuthProtectedResourceMetadata } from '@modelcontextprotocol/sdk/client/auth.js';
import { z } from 'zod';
import { isSafeMcpOAuthUrl } from './isSafeMcpOAuthUrl.js';

const AuthorizationMetadataSchema = z.object({
  issuer: z.string().url(),
  authorization_endpoint: z.string().url().optional(),
  device_authorization_endpoint: z.string().url().optional(),
  token_endpoint: z.string().url(),
  registration_endpoint: z.string().url().optional(),
  grant_types_supported: z.array(z.string()).default([]),
  response_types_supported: z.array(z.string()).default([]),
  scopes_supported: z.array(z.string()).default([]),
  code_challenge_methods_supported: z.array(z.string()).optional(),
});

export type McpAuthorizationServerMetadata = z.infer<typeof AuthorizationMetadataSchema>;

export interface McpOAuthDiscoveryResult {
  issuer: string;
  resource: string;
  metadata: McpAuthorizationServerMetadata;
}

export async function discoverMcpOAuth(
  serverUrl: string,
  resourceMetadataUrl: URL | undefined,
  fetcher: typeof fetch,
): Promise<McpOAuthDiscoveryResult> {
  if (!isSafeMcpOAuthUrl(serverUrl) || (resourceMetadataUrl && !isSafeMcpOAuthUrl(resourceMetadataUrl)))
    throw new Error('OAuth URLs must use HTTPS or local HTTP');
  const resourceMetadata = await discoverOAuthProtectedResourceMetadata(serverUrl, {
    ...(resourceMetadataUrl ? { resourceMetadataUrl } : {}),
  }, fetcher);
  const resource = resourceMetadata.resource;
  const issuer = resourceMetadata.authorization_servers?.[0];
  if (!issuer || !isSafeMcpOAuthUrl(issuer)) throw new Error('OAuth resource metadata has no usable authorization server');
  const issuerUrl = new URL(issuer);
  const path = issuerUrl.pathname.replace(/\/$/, '');
  const endpoints = path
    ? [
        new URL(`/.well-known/oauth-authorization-server${path}`, issuerUrl),
        new URL(`/.well-known/openid-configuration${path}`, issuerUrl),
        new URL(`${path}/.well-known/openid-configuration`, issuerUrl),
      ]
    : [new URL('/.well-known/oauth-authorization-server', issuerUrl), new URL('/.well-known/openid-configuration', issuerUrl)];
  let metadata: McpAuthorizationServerMetadata | null = null;
  for (const endpoint of endpoints) {
    const response = await fetcher(endpoint, { headers: { Accept: 'application/json' } });
    if (response.status === 404) {
      await response.body?.cancel();
      continue;
    }
    if (!response.ok) throw new Error(`OAuth metadata request failed (HTTP ${response.status})`);
    metadata = AuthorizationMetadataSchema.parse(await response.json());
    break;
  }
  if (!metadata || metadata.issuer !== issuer) throw new Error('OAuth issuer metadata is unavailable or mismatched');
  if (!metadata.device_authorization_endpoint && !metadata.authorization_endpoint)
    throw new Error('OAuth metadata offers no supported authorization endpoint');
  if ([metadata.issuer, metadata.authorization_endpoint, metadata.device_authorization_endpoint, metadata.token_endpoint, metadata.registration_endpoint]
    .some((url) => url !== undefined && !isSafeMcpOAuthUrl(url)))
    throw new Error('OAuth endpoints must use HTTPS or local HTTP');
  return { issuer, resource, metadata };
}
