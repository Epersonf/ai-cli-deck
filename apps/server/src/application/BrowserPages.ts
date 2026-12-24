import type { BrowserEngine, PageDriver } from './browserTypes.js';

/** The open headless page of each session, replaced after Chromium exits. */
export class BrowserPages {
  private readonly pages = new Map<string, Promise<PageDriver>>();

  /** Last web address of each session, to bring a replacement page back to it. */
  private readonly lastUrls = new Map<string, string>();

  constructor(
    private readonly engine: BrowserEngine,
    private readonly ensureInstalled: () => Promise<void>,
    private readonly used: () => void,
  ) {}

  private async page(key: string): Promise<PageDriver> {
    await this.ensureInstalled();
    this.used();
    let page = this.pages.get(key);
    if (!page) {
      page = this.open(key);
      this.pages.set(key, page);
      page.catch(() => this.pages.delete(key));
    }
    return page;
  }

  private async open(key: string): Promise<PageDriver> {
    const page = await this.engine.newPage();
    // A page that is gone (tab closed, Chromium died) must not stay cached: the next use opens a fresh one.
    page.onClose(() => {
      void this.pages.get(key)?.then((cached) => {
        if (cached === page) this.pages.delete(key);
      });
    });
    const last = this.lastUrls.get(key);
    if (last !== undefined) {
      // Never hand out a blank page in place of the lost one; if the address cannot load, say so.
      try {
        await page.goto(last);
      } catch (e) {
        this.lastUrls.delete(key);
        await page.close().catch(() => undefined);
        throw e;
      }
    }
    return page;
  }

  private async on<T>(key: string, job: (page: PageDriver) => Promise<T>): Promise<T> {
    const page = await this.page(key);
    const result = await job(page);
    const url = page.url();
    if (/^https?:/.test(url)) this.lastUrls.set(key, url);
    return result;
  }

  /** Runs `job` on the page; one that turns out to be closed is replaced once and the job retried. */
  async run<T>(key: string, job: (page: PageDriver) => Promise<T>): Promise<T> {
    try {
      return await this.on(key, job);
    } catch (e) {
      if (!/closed|disconnected|crashed/i.test(e instanceof Error ? e.message : '')) throw e;
      this.pages.delete(key);
      return this.on(key, job);
    }
  }

  /** Closes the page of a tab the person closed. Nothing happens when it was never opened. */
  async close(key: string): Promise<void> {
    const page = this.pages.get(key);
    this.pages.delete(key);
    this.lastUrls.delete(key);
    await (await page?.catch(() => undefined))?.close().catch(() => undefined);
  }

  clear(): void {
    this.pages.clear();
  }
}
