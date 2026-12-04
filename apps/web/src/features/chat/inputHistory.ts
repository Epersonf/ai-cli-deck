import type { PermissionMode } from '@deck/shared';
import { RISKY } from './risky';

/** Walks the messages sent before: `up` goes back, `down` forward and finally returns to what was being typed. */
export interface HistoryCursor {
  /** Index into the messages (newest last); null: not browsing. */
  at: number | null;
  /** What was in the box when browsing began. */
  draft: string;
}

export const START: HistoryCursor = { at: null, draft: '' };

export function stepHistory(
  sent: readonly string[],
  cursor: HistoryCursor,
  current: string,
  direction: 'up' | 'down',
): { text: string; cursor: HistoryCursor } | null {
  if (sent.length === 0) return null;
  if (direction === 'up') {
    const at = cursor.at === null ? sent.length - 1 : Math.max(0, cursor.at - 1);
    return {
      text: sent[at] ?? '',
      cursor: { at, draft: cursor.at === null ? current : cursor.draft },
    };
  }
  if (cursor.at === null) return null;
  const at = cursor.at + 1;
  return at >= sent.length
    ? { text: cursor.draft, cursor: START }
    : { text: sent[at] ?? '', cursor: { at, draft: cursor.draft } };
}

/** The next mode when Shift+Tab is pressed; modes that run without asking are never reached this way. */
export function nextMode(
  modes: readonly PermissionMode[],
  current: PermissionMode,
): PermissionMode | null {
  const safe = modes.filter((mode) => !RISKY.includes(mode));
  if (safe.length < 2) return null;
  const at = safe.indexOf(current);
  return safe[(at + 1) % safe.length] ?? null;
}

/** `!ls -la` runs on the machine; `!!` or a lone `!` is plain text. */
export function shellCommand(text: string): string | null {
  const match = /^!(?!!)\s*(\S[\s\S]*)$/.exec(text.trim());
  return match?.[1] ?? null;
}
