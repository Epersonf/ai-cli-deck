import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { describe, expect, it } from 'vitest';

const styles = ['base', 'chat', 'chatBlocks']
  .map((name) => readFileSync(resolve(import.meta.dirname, '../../styles', `${name}.css`), 'utf8'))
  .join('\n');

// Real layout needs Chromium: jsdom cannot measure widths.
describe.skipIf(!existsSync(chromium.executablePath()))('long tool name in Chromium', () => {
  it('ends in an ellipsis and keeps the state inside the card', async () => {
    const browser = await chromium.launch({ args: ['--no-sandbox'] });
    try {
      const page = await browser.newPage({ viewport: { width: 320, height: 600 } });
      await page.setContent(`<style>${styles}</style>
        <div class="chat-scroll"><div class="chat-column"><div class="tool-card">
          <button class="tool-head">
            <span class="tool-icon"></span>
            <strong>${'codex_apps.video_understanding.get_metadata'.repeat(2)}</strong>
            <span class="tool-title">"C:\\WINDOWS\\System32"</span>
            <span class="tool-state">concluído</span>
          </button>
        </div></div></div>`);
      const layout = await page.evaluate(() => {
        const find = (selector: string): HTMLElement => document.querySelector(selector)!;
        const scroll = find('.chat-scroll');
        return {
          overflow: scroll.scrollWidth - scroll.clientWidth,
          ellipsis: getComputedStyle(find('strong')).textOverflow,
          stateRight: find('.tool-state').getBoundingClientRect().right,
          cardRight: find('.tool-card').getBoundingClientRect().right,
        };
      });
      expect(layout.overflow).toBe(0);
      expect(layout.ellipsis).toBe('ellipsis');
      expect(layout.stateRight).toBeLessThanOrEqual(layout.cardRight);
    } finally {
      await browser.close();
    }
  }, 30_000);
});
