import type { Duplex } from 'node:stream';

/** Asks the deck's own tailnet address for a page: any HTTP answer proves the private link is up end to end. */
export class TailnetSelfCheck {
  constructor(
    private readonly open: (host: string) => Promise<Duplex>,
    private readonly timeoutMs = 5000,
  ) {}

  async answers(host: string): Promise<boolean> {
    let stream: Duplex | null = null;
    try {
      stream = await this.open(host);
      const open = stream;
      return await new Promise<boolean>((resolve) => {
        const timer = setTimeout(() => resolve(false), this.timeoutMs);
        const done = (answered: boolean): void => { clearTimeout(timer); resolve(answered); };
        open.once('data', (chunk: Buffer | string) => done(chunk.toString().startsWith('HTTP/')));
        open.once('error', () => done(false));
        open.once('close', () => done(false));
        open.write(`GET / HTTP/1.0\r\nHost: ${host}\r\nConnection: close\r\n\r\n`);
      });
    } catch {
      return false;
    } finally {
      stream?.destroy();
    }
  }
}
