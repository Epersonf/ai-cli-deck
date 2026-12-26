import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { McpServers } from './McpServers.js';
import { McpOAuthService } from './McpOAuthService.js';
import { MemoryMcpOAuthStore } from '../testing/MemoryMcpOAuthStore.js';

let directory = '';
afterEach(() => {
  if (directory) rmSync(directory, { recursive: true, force: true });
  directory = '';
});

describe('MCP OAuth', () => {
  it('discovers RFC 9728 metadata, registers a device client, polls, and never lists token values', async () => {
    directory = mkdtempSync(join(tmpdir(), 'mcp-oauth-'));
    const servers = new McpServers(directory);
    await servers.put('codex', {
      type: 'http',
      name: 'epi',
      url: 'https://mcp.example.test/mcp',
      headers: {},
    });
    let tokenPolls = 0;
    let now = 10_000;
    const fetcher: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.endsWith('/mcp') && new Headers(init?.headers).has('authorization'))
        return Response.json({ jsonrpc: '2.0', id: 'deck-oauth-probe', result: { protocolVersion: '2025-03-26' } });
      if (url.endsWith('/mcp'))
        return new Response('', {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer resource_metadata="https://mcp.example.test/.well-known/resource"' },
        });
      if (url.endsWith('/.well-known/resource'))
        return Response.json({
          resource: 'https://mcp.example.test/mcp',
          authorization_servers: ['https://auth.example.test'],
          scopes_supported: ['mcp'],
        });
      if (url.endsWith('/.well-known/oauth-authorization-server'))
        return Response.json({
          issuer: 'https://auth.example.test',
          registration_endpoint: 'https://auth.example.test/register',
          device_authorization_endpoint: 'https://auth.example.test/device',
          token_endpoint: 'https://auth.example.test/token',
          grant_types_supported: ['urn:ietf:params:oauth:grant-type:device_code'],
          token_endpoint_auth_methods_supported: ['none'],
          scopes_supported: ['mcp'],
        });
      if (url.endsWith('/register')) return Response.json({
        client_id: 'client-1',
        client_name: 'ai-cli-deck',
        redirect_uris: ['http://127.0.0.1:3000/callback'],
        grant_types: ['urn:ietf:params:oauth:grant-type:device_code'],
        response_types: [],
      }, { status: 201 });
      if (url.endsWith('/device'))
        return Response.json({
          device_code: 'device-secret',
          user_code: 'ABCD-EFGH',
          verification_uri: 'https://auth.example.test/verify',
          verification_uri_complete: 'https://auth.example.test/verify?user_code=ABCD-EFGH',
          interval: 1,
          expires_in: 600,
        });
      if (url.endsWith('/token')) {
        expect(init?.redirect).toBe('error');
        tokenPolls += 1;
        if (tokenPolls === 1) return Response.json({ error: 'authorization_pending' }, { status: 400 });
        return Response.json({ access_token: 'oauth-access-secret', token_type: 'Bearer', expires_in: 3600 });
      }
      throw new Error(`Unexpected OAuth request ${url} ${init?.method ?? 'GET'}`);
    };
    const store = new MemoryMcpOAuthStore();
    const oauth = new McpOAuthService(servers, store, fetcher, () => now);

    const login = await oauth.login('codex', 'epi', 'http://127.0.0.1:3000/callback');
    expect(login).toEqual({
      status: 'pending',
      authorizationUrl: 'https://auth.example.test/verify?user_code=ABCD-EFGH',
      userCode: 'ABCD-EFGH',
    });
    expect(await oauth.status('codex', 'epi')).toBe('pending');
    now += 1000;
    expect(await oauth.status('codex', 'epi')).toBe('pending');
    now += 1000;
    expect(await oauth.status('codex', 'epi')).toBe('authenticated');
    const config = oauth.sdk('codex')['epi'] as { envHeaders: Record<string, string> };
    const authorizationEnv = config.envHeaders['Authorization'];
    expect(authorizationEnv).toBeTruthy();
    expect(oauth.agentEnvironment('codex')[authorizationEnv ?? '']).toBe('Bearer oauth-access-secret');
    expect(JSON.stringify(await oauth.list('codex'))).not.toContain('oauth-access-secret');
    expect(JSON.stringify(login)).not.toContain('device-secret');
  });

  it('starts authorization code flow with PKCE when the server offers no device endpoint', async () => {
    directory = mkdtempSync(join(tmpdir(), 'mcp-oauth-code-'));
    const servers = new McpServers(directory);
    await servers.put('claude', {
      type: 'http',
      name: 'secure',
      url: 'https://mcp.example.test/mcp',
      headers: {},
    });
    let registeredGrants: string[] = [];
    const fetcher: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.endsWith('/mcp'))
        return new Response('', { status: 401, headers: { 'WWW-Authenticate': 'Bearer resource_metadata="https://mcp.example.test/resource"' } });
      if (url.endsWith('/resource'))
        return Response.json({ resource: 'https://mcp.example.test/mcp', authorization_servers: ['https://auth.example.test'] });
      if (url.endsWith('/.well-known/oauth-authorization-server'))
        return Response.json({
          issuer: 'https://auth.example.test',
          authorization_endpoint: 'https://auth.example.test/authorize',
          token_endpoint: 'https://auth.example.test/token',
          registration_endpoint: 'https://auth.example.test/register',
          grant_types_supported: ['authorization_code'],
          response_types_supported: ['code'],
          token_endpoint_auth_methods_supported: ['none'],
        });
      if (url.endsWith('/register')) {
        registeredGrants = (JSON.parse(String(init?.body)) as { grant_types: string[] }).grant_types;
        return Response.json({
          client_id: 'public-client',
          client_name: 'ai-cli-deck',
          redirect_uris: ['http://127.0.0.1:3000/callback'],
          grant_types: registeredGrants,
          response_types: ['code'],
        }, { status: 201 });
      }
      throw new Error(`Unexpected OAuth request ${url} ${init?.method ?? 'GET'}`);
    };
    const oauth = new McpOAuthService(servers, new MemoryMcpOAuthStore(), fetcher, () => 10_000);

    const login = await oauth.login('claude', 'secure', 'http://127.0.0.1:3000/callback');
    expect(login.status).toBe('pending');
    if (login.status !== 'pending') throw new Error('authorization URL missing');
    const authorization = new URL(login.authorizationUrl);
    expect(authorization.searchParams.get('code_challenge_method')).toBe('S256');
    expect(authorization.searchParams.get('code_challenge')).toBeTruthy();
    expect(authorization.searchParams.get('resource')).toBe('https://mcp.example.test/mcp');
    expect(authorization.searchParams.get('redirect_uri')).toBe('http://127.0.0.1:3000/callback');
    expect(registeredGrants).toEqual(['authorization_code']);
    expect(await oauth.status('claude', 'secure')).toBe('pending');
  });

});
