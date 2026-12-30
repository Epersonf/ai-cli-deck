interface Entry<T> {
  answer: Promise<T>;
  expiresAt: number;
}

/** Remembers an async answer per key for a while; callers that arrive meanwhile share the same load. */
export class AsyncTtlCache<T> {
  private readonly entries = new Map<string, Entry<T>>();

  constructor(private readonly ttlMs: number) {}

  get(key: string, load: () => Promise<T>): Promise<T> {
    const known = this.entries.get(key);
    if (known && known.expiresAt > Date.now()) return known.answer;
    const answer = load();
    this.entries.set(key, { answer, expiresAt: Date.now() + this.ttlMs });
    // A failure is not worth remembering: the next caller tries again.
    answer.catch(() => {
      if (this.entries.get(key)?.answer === answer) this.entries.delete(key);
    });
    return answer;
  }

  clear(): void {
    this.entries.clear();
  }
}
