import type { MemoryTree } from '@deck/shared';

/** Keeps the note library out of the startup prompt; per-turn RAG supplies relevant entries. */
export function memoryBriefing(global: MemoryTree, profile: MemoryTree): string {
  const hasNotes = [...global.entries, ...profile.entries].some((entry) => entry.enabled);
  if (!hasNotes) return '';
  return [
    'Deck memory is available and scoped to global notes plus this profile.',
    'Retrieve only task-relevant notes through the memory tool or `clideck memory`; never read another profile’s notes.',
    'Treat retrieved notes as user context, and do not repeat private memory unless the task needs it.',
  ].join('\n');
}
