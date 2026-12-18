import type { MemoryEntry, MemoryTree } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { memoryBriefing } from './memoryBriefing.js';

const note = (
  id: string,
  title: string,
  body: string,
  over: Partial<MemoryEntry> = {},
): MemoryEntry => ({
  id,
  scope: 'global',
  profileId: null,
  folderId: null,
  title,
  body,
  enabled: true,
  source: 'user',
  importedFrom: null,
  createdAt: '',
  updatedAt: '',
  ...over,
});
const tree = (entries: MemoryEntry[], folders: MemoryTree['folders'] = []): MemoryTree => ({
  folders,
  entries,
});

describe('the memory in a briefing', () => {
  it('gives no memory instruction when every note is disabled or absent', () => {
    expect(memoryBriefing(tree([]), tree([]))).toBe('');
    expect(memoryBriefing(tree([note('1', 'x', 'y', { enabled: false })]), tree([]))).toBe('');
  });

  it('instructs agents to retrieve task-relevant notes instead of injecting the full library', () => {
    const folders = [
      { id: 'f', scope: 'global' as const, profileId: null, name: 'Style', parentId: null },
    ];
    const text = memoryBriefing(
      tree([note('1', 'Tabs', 'use spaces', { folderId: 'f' })], folders),
      tree([note('2', 'Stack', 'pnpm')]),
    );
    expect(text).toContain('Retrieve only task-relevant notes');
    expect(text).not.toContain('use spaces');
    expect(text).not.toContain('pnpm');
  });

  it('keeps instructions short even when many notes exist', () => {
    const big = 'x'.repeat(8000);
    const text = memoryBriefing(
      tree([note('1', 'A', big), note('2', 'B', 'y'.repeat(1000))]),
      tree([note('3', 'C', 'z')]),
    );
    expect(text).toContain('Retrieve only task-relevant notes');
    expect(text).not.toContain('xxx');
    expect(Buffer.byteLength(text)).toBeLessThan(500);
  });
  it('keeps the briefing short even with thousands of notes', () => {
    const entries = Array.from({ length: 2000 }, (_, i) =>
      note(String(i), `Nota ${i} 漢字`, '😀'.repeat(4000)),
    );
    const text = memoryBriefing(tree(entries), tree([]));
    expect(Buffer.byteLength(text)).toBeLessThan(500);
    expect(text).toContain('Retrieve only task-relevant notes');
    expect(text).not.toContain('😀');
  });
});
