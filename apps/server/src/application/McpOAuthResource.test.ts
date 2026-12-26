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

describe('MCP OAuth resource binding', () => {
  it('never forwards a saved token after the server URL changes', async () => {
    directory = mkdtempSync(join(tmpdir(), 'mcp-oauth-resource-'));
    const servers = new McpServers(directory);
    await servers.put('codex', { type: 'http', name: 'epi', url: 'https://old.example.test/mcp', headers: {} });
    const store = new MemoryMcpOAuthStore();
    await store.write({
      profile: 'codex',
      name: 'epi',
      resource: 'https://old.example.test/mcp',
      issuer: 'https://old.example.test',
      metadata: {
        tokenEndpoint: 'https://old.example.test/token',
        grantTypesSupported: [],
        responseTypesSupported: [],
        scopesSupported: [],
      },
      client: { clientId: 'client-old' },
      redirectUri: 'http://127.0.0.1:3000/callback',
      status: 'authenticated',
      tokens: { accessToken: 'test-only-old-access-value', tokenType: 'Bearer' },
    });
    await servers.put('codex', { type: 'http', name: 'epi', url: 'https://new.example.test/mcp', headers: {} });
    const oauth = new McpOAuthService(servers, store);

    expect((await oauth.list('codex'))[0]?.authState).toBe('required');
    expect(oauth.agentEnvironment('codex')).toEqual({});
  });

  it('refreshes an expiring token and keeps the rotated value server-side', async () => {
    directory = mkdtempSync(join(tmpdir(), 'mcp-oauth-refresh-'));
    const servers = new McpServers(directory);
    await servers.put('codex', { type: 'http', name: 'epi', url: 'https://mcp.example.test/mcp', headers: {} });
    const store = new MemoryMcpOAuthStore();
    await store.write({
      profile: 'codex',
      name: 'epi',
      resource: 'https://mcp.example.test/mcp',
      issuer: 'https://auth.example.test',
      metadata: {
        tokenEndpoint: 'https://auth.example.test/token',
        grantTypesSupported: [],
        responseTypesSupported: [],
        scopesSupported: [],
      },
      client: { clientId: 'client-refresh' },
      redirectUri: 'http://127.0.0.1:3000/callback',
      status: 'authenticated',
      tokens: {
        accessToken: 'test-only-expiring-value',
        refreshToken: 'test-only-refresh-value',
        tokenType: 'Bearer',
        expiresAt: 11_000,
      },
    });
    const fetcher: typeof fetch = async (_input, init) => {
      expect(init?.redirect).toBe('error');
      return Response.json({
        access_token: 'test-only-refreshed-value',
        refresh_token: 'test-only-rotated-refresh',
        token_type: 'Bearer',
        expires_in: 3600,
      });
    };
    const oauth = new McpOAuthService(servers, store, fetcher, () => 10_000);

    expect(await oauth.status('codex', 'epi')).toBe('authenticated');
    expect(oauth.agentEnvironment('codex')).toMatchObject({ DECK_MCP_EPI_HEADER_0: 'Bearer test-only-refreshed-value' });
    expect(JSON.stringify(await oauth.list('codex'))).not.toContain('test-only-refreshed-value');
  });
});
