import { mkdtempSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { McpServerSchema, type McpServer } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { McpServers } from './McpServers.js';

const remote: McpServer = McpServerSchema.parse({
  type: 'http',
  name: 'linear',
  url: 'https://mcp.example.com/mcp',
  headers: { Authorization: 'Bearer tok-123' },
});
const local = McpServerSchema.parse({
  type: 'stdio',
  name: 'files',
  command: 'npx',
  args: ['-y', 'x'],
});

describe('McpServers', () => {
  it('keeps servers per profile, owner-only, and never lists secret values', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'mcp-'));
    const store = new McpServers(dir);
    await store.put('claude', remote);
    const views = await store.put('claude', local);
    expect(views.map((v) => v.name)).toEqual(['linear', 'files']);
    expect(JSON.stringify(views)).not.toContain('tok-123');
    expect(views[0]?.secrets).toEqual(['Authorization']);
    expect(await store.list('other')).toEqual([]);
    expect(statSync(join(dir, 'claude.json')).mode & 0o077).toBe(0);
  });

  it('replaces by name, removes, and survives a restart', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'mcp-'));
    const store = new McpServers(dir);
    await store.put('claude', remote);
    await store.put(
      'claude',
      McpServerSchema.parse({ ...remote, url: 'https://other.example.com/mcp' }),
    );
    expect(readFileSync(join(dir, 'claude.json'), 'utf8')).toContain('other.example.com');
    const fresh = new McpServers(dir);
    await fresh.restore();
    expect(fresh.sdk('claude')).toEqual({
      linear: {
        type: 'http',
        url: 'https://other.example.com/mcp',
        headers: { Authorization: 'Bearer tok-123' },
      },
    });
    await fresh.remove('claude', 'linear');
    expect(fresh.sdk('claude')).toEqual({});
    await expect(fresh.remove('claude', 'linear')).rejects.toThrow();
  });

  it('refuses the reserved name and bad URLs', () => {
    expect(() => McpServerSchema.parse({ ...remote, name: 'deck' })).toThrow();
    expect(() => McpServerSchema.parse({ ...remote, url: 'file:///x' })).toThrow();
  });
});
