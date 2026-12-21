/** Formats bytes with compact binary units for the file explorer. */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes;
  let unit = -1;
  do {
    value /= 1024;
    unit += 1;
  } while (value >= 1024 && unit < units.length - 1);
  const rounded = Number(value.toFixed(value < 10 ? 1 : 0));
  return `${rounded} ${units[unit] ?? 'TB'}`;
}
