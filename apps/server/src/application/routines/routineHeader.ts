/** How a scheduled message starts, so the reader knows nobody is typing it now. */
export function routineHeader(id: string): string {
  return `[Routine ${id}`;
}
