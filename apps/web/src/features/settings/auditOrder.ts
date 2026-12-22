/** Settings changes ordered by time, newest first; the server keeps them oldest first. */
export function newestFirst<T extends { at: string }>(entries: readonly T[]): T[] {
  return [...entries].sort((left, right) => Date.parse(right.at) - Date.parse(left.at));
}
