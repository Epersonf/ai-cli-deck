/** Days of crash history kept on disk; the documented guarantee is at least three. */
export const CRASH_RETENTION_DAYS = 7;

/** Drops journal lines older than the retention window; unreadable lines are dropped too. */
export function pruneLog(text: string, now: Date): string {
  const oldest = now.getTime() - CRASH_RETENTION_DAYS * 86_400_000;
  const kept = text.split('\n').filter((line) => {
    try { return Date.parse((JSON.parse(line) as { at: string }).at) >= oldest; } catch { return false; }
  });
  return kept.length ? `${kept.join('\n')}\n` : '';
}
