import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { MemoryVectorRow } from '../../application/MemoryVectorStorePort.js';
import { LanceMemoryVectorStore } from './LanceMemoryVectorStore.js';

const vector = (first: number, second: number): number[] => [first, second, ...Array<number>(382).fill(0)];
const row = (id: string, scope: 'global' | 'profile', profileId: string, values: number[]): MemoryVectorRow => ({
  id, kind: 'chunk', scopeKey: scope === 'global' ? 'global' : `profile:${profileId}`, scope, profileId,
  noteId: id, title: id, text: id, chunk: 0, fingerprint: 'v1', vector: values,
});
const state = (scopeKey: string, scope: 'global' | 'profile', profileId: string): MemoryVectorRow => ({
  id: `state:${scopeKey}`, kind: 'state', scopeKey, scope, profileId, noteId: '', title: '', text: '',
  chunk: 0, fingerprint: 'v1', vector: Array<number>(384).fill(0),
});

describe('LanceMemoryVectorStore', () => {
  it('persists fingerprints and filters semantic search to global plus the active profile', async () => {
    const store = new LanceMemoryVectorStore(mkdtempSync(join(tmpdir(), 'memory-vectors-')));
    await store.replace('global', [state('global', 'global', ''), row('global-note', 'global', '', vector(1, 0))]);
    await store.replace('profile:claude', [state('profile:claude', 'profile', 'claude'), row('claude-note', 'profile', 'claude', vector(0.9, 0.1))]);
    await store.replace('profile:codex', [state('profile:codex', 'profile', 'codex'), row('codex-note', 'profile', 'codex', vector(1, 0))]);
    expect(await store.fingerprint('profile:claude')).toBe('v1');
    expect((await store.search(vector(1, 0), 'claude', 10)).map((hit) => hit.noteId)).toContain('global-note');
    expect((await store.search(vector(1, 0), 'claude', 10)).map((hit) => hit.noteId)).toContain('claude-note');
    expect((await store.search(vector(1, 0), 'claude', 10)).map((hit) => hit.noteId)).not.toContain('codex-note');
    await store.replace('profile:claude', [state('profile:claude', 'profile', 'claude')]);
    expect((await store.search(vector(1, 0), 'claude', 10)).map((hit) => hit.noteId)).not.toContain('claude-note');
  });
});
