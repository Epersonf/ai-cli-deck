/** A bounded in-memory view of server failures hidden by generic client responses. */
export class ServerErrorLog {
  private readonly entries: {
    at: string;
    method: string;
    path: string;
    status: number;
    message: string;
  }[] = [];

  constructor(private readonly now: () => Date = () => new Date()) {}

  record(method: string, url: string, status: number, error: Error): void {
    this.entries.push({
      at: this.now().toISOString(),
      method,
      path: new URL(url, 'http://deck.local').pathname,
      status,
      message: error.message,
    });
    if (this.entries.length > 50) this.entries.splice(0, this.entries.length - 50);
  }

  read(limit = 20) {
    const count = Math.min(Math.max(Math.floor(limit), 1), this.entries.length);
    return this.entries.slice(-count);
  }
}
