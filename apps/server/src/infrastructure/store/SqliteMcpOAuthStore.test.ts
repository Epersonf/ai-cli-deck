import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { SqliteMcpOAuthStore } from './SqliteMcpOAuthStore.js';

let directory = '';
afterEach(async () => {
  if (directory) await rm(directory, { recursive: true, force: true });
  directory = '';
});

describe('SQLite MCP OAuth store', () => {
  it('encrypts tokens, restricts storage permissions, and restores after restart', async () => {
    directory = await mkdtemp(join(tmpdir(), 'deck-mcp-oauth-store-'));
    const database = join(directory, 'mcp-oauth.sqlite');
    const key = join(directory, 'mcp-oauth.key');
    const store = await SqliteMcpOAuthStore.open(database, key);
    const record = {
      profile: 'codex',
      name: 'epi',
      resource: 'https://mcp.example.test/mcp',
      issuer: 'https://auth.example.test',
      metadata: {
        deviceAuthorizationEndpoint: 'https://auth.example.test/device',
        tokenEndpoint: 'https://auth.example.test/token',
        registrationEndpoint: 'https://auth.example.test/register',
        grantTypesSupported: ['urn:ietf:params:oauth:grant-type:device_code'],
        responseTypesSupported: [],
        scopesSupported: ['mcp'],
      },
      client: { clientId: 'client-test' },
      redirectUri: 'http://127.0.0.1:3000/callback',
      status: 'authenticated' as const,
      tokens: { accessToken: 'test-only-access-value', tokenType: 'Bearer', expiresAt: 2_000_000 },
    };
    await store.write(record);

    expect((await readFile(database)).toString('utf8')).not.toContain('test-only-access-value');
    expect((await stat(database)).mode & 0o077).toBe(0);
    expect((await stat(key)).mode & 0o077).toBe(0);
    expect((await SqliteMcpOAuthStore.open(database, key)).read('codex', 'epi')).toEqual(record);
  });
});
