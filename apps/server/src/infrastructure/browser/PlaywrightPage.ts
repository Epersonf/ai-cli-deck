import type { Page } from 'playwright-core';
import type { PageDriver } from '../../application/browserTypes.js';

const NAV_TIMEOUT_MS = 20_000;
const ACTION_TIMEOUT_MS = 8_000;
const OUTLINE_LIMIT = 16_000;
/** One headless Playwright page driven by the agent. */
export class PlaywrightPage implements PageDriver {
  constructor(private readonly page: Page) {}
  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT_MS });
  }
  async back(): Promise<void> {
    await this.page.goBack({ timeout: NAV_TIMEOUT_MS });
  }
  async forward(): Promise<void> {
    await this.page.goForward({ timeout: NAV_TIMEOUT_MS });
  }
  async reload(): Promise<void> {
    await this.page.reload({ timeout: NAV_TIMEOUT_MS });
  }
  url(): string {
    return this.page.url();
  }
  title(): Promise<string> {
    return this.page.title();
  }
  screenshot(): Promise<Buffer> {
    return this.page.screenshot({ type: 'jpeg', quality: 70 });
  }
  async outline(): Promise<string> {
    const text = await this.page.locator('body').ariaSnapshot({ timeout: ACTION_TIMEOUT_MS });
    return text.length > OUTLINE_LIMIT ? `${text.slice(0, OUTLINE_LIMIT)}\n… (truncated)` : text;
  }
  async clickAt(x: number, y: number): Promise<void> {
    await this.page.mouse.click(x, y);
  }
  async clickTarget(target: string): Promise<void> {
    await this.page.locator(target).first().click({ timeout: ACTION_TIMEOUT_MS });
  }
  async fill(target: string, text: string): Promise<void> {
    await this.page.locator(target).first().fill(text, { timeout: ACTION_TIMEOUT_MS });
  }
  async type(text: string): Promise<void> {
    await this.page.keyboard.type(text);
  }
  async press(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }
  async scroll(dy: number, dx = 0): Promise<void> {
    await this.page.mouse.wheel(dx, dy);
  }

  async close(): Promise<void> {
    // The page's own context holds only this page; closing it frees the memory too.
    await this.page
      .context()
      .close()
      .catch(() => undefined);
  }
  onClose(listener: () => void): void {
    this.page.once('close', listener);
  }

}
