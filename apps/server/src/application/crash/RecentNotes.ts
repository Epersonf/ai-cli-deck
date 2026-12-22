const LIMIT = 30;

/** The newest lines of what happened around the server, kept in time order and without repeats. */
export class RecentNotes {
  private readonly lines: string[] = [];

  add(line: string): void {
    this.lines.push(line);
    if (this.lines.length > LIMIT) this.lines.shift();
  }

  get size(): number { return this.lines.length; }

  /** `events` plus the notes; when there is nothing to add the order of `events` is left alone. */
  merge(events: readonly string[], extra: readonly string[] = []): string[] {
    if (!this.lines.length && !extra.length) return [...events];
    return [...new Set([...events, ...this.lines, ...extra])].sort().slice(-LIMIT);
  }
}
