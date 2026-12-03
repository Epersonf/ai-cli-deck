import type { RawFileEntry } from '../domain/ports.js';

/** Sorts folders first; dotfiles and dotfolders are dropped unless `showHidden`. */
export function filterEntries(entries: readonly RawFileEntry[], showHidden: boolean): RawFileEntry[] {
  const visible = showHidden ? [...entries] : entries.filter((entry) => !entry.name.startsWith('.'));
  return visible.sort((a, b) =>
    a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === 'dir' ? -1 : 1,
  );
}
