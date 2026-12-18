import { existsSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { MemoryTree } from '@deck/shared';
import { MarkdownMemoryStore } from './MarkdownMemoryStore.js';

const entry = (body: string) => ({
  id: 'note-1', scope: 'profile' as const, profileId: 'claude', folderId: 'folder-1',
  title: 'Preference', body, enabled: true, source: 'user' as const, importedFrom: null,
  createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z',
});

describe('MarkdownMemoryStore', () => {
  it('persists note and folder Markdown with files under 150 lines', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'memory-md-'));
    const store = new MarkdownMemoryStore(dir);
    const tree: MemoryTree = {
      folders: [{ id: 'folder-1', scope: 'profile', profileId: 'claude', name: 'Work', parentId: null }],
      entries: [entry(Array.from({ length: 350 }, (_, i) => `line ${i}`).join('\n'))],
    };
    await store.save('profile:claude', tree);
    const files = [join(dir, 'profiles/claude/folders/folder-1.md'), ...readdirSync(join(dir, 'profiles/claude/notes')).map((name) => join(dir, 'profiles/claude/notes', name))];
    expect(files.every(existsSync)).toBe(true);
    expect(files.every((file) => readFileSync(file, 'utf8').split('\n').length <= 150)).toBe(true);
    expect(await store.loadAll()).toEqual({ 'profile:claude': tree });
  });

  it('does not read unused legacy JSON files', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'memory-migrate-'));
    const oldFile = join(dir, 'global.json');
    await import('node:fs/promises').then(({ writeFile, mkdir }) =>
      mkdir(dir, { recursive: true }).then(() => writeFile(oldFile, JSON.stringify({ folders: [], entries: [entry('unused')] }))),
    );
    expect(await new MarkdownMemoryStore(dir).loadAll()).toEqual({});
  });
});
