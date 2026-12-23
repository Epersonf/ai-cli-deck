import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FileAgentAudit } from './FileAgentAudit.js';
import { JsonGrantStore } from './JsonGrantStore.js';
import { JsonTagGrantStore } from './JsonTagGrantStore.js';

describe('agent storage', () => {
  it('keeps approved agents and the audit trail in files only the owner can read', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'agents-'));
    try {
      const grant = { node: { id: 'n1', name: 'vm', ip: '100.64.0.2' }, name: 'Duet', scopes: ['read' as const], approvedAt: '2026-12-23T00:00:00.000Z' };
      const store = new JsonGrantStore(join(dir, 'agent-clients.json'));
      await store.save([grant]);
      expect(await store.load()).toEqual([grant]);
      expect((await stat(join(dir, 'agent-clients.json'))).mode & 0o777).toBe(0o600);
      const audit = new FileAgentAudit(join(dir, 'agent-audit.log'), () => new Date('2026-12-23T00:00:00Z'));
      audit.record({ kind: 'approved', nodeId: 'n1', detail: 'read' });
      expect((await stat(join(dir, 'agent-audit.log'))).mode & 0o777).toBe(0o600);
      expect(JSON.parse((await readFile(join(dir, 'agent-audit.log'), 'utf8')).trim())).toMatchObject({ kind: 'approved', nodeId: 'n1' });
      expect(await new JsonGrantStore(join(dir, 'missing.json')).load()).toEqual([]);
      const tags = new JsonTagGrantStore(join(dir, 'agent-tags.json'));
      const tag = { tag: 'tag:ai-client', scopes: ['read' as const], approvedAt: '2026-12-23T00:00:00.000Z', nodes: [] };
      await tags.save([tag]);
      expect(await tags.load()).toEqual([tag]);
      expect((await stat(join(dir, 'agent-tags.json'))).mode & 0o777).toBe(0o600);
    } finally { await rm(dir, { recursive: true, force: true }); }
  });
});
