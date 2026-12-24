import { describe, expect, it } from 'vitest';
import { BrowserPages } from './BrowserPages.js';
import type { BrowserEngine, PageDriver } from './browserTypes.js';

function engine(broken: () => boolean) {
  const opened: { url: string; dead: boolean }[] = [];
  const newPage = async () => {
    const state = { url: 'about:blank', dead: false };
    opened.push(state);
    return {
      url: () => state.url,
      goto: async (url: string) => {
        if (broken()) throw new Error('net::ERR_FAILED');
        state.url = url;
      },
      onClose: () => undefined,
      close: async () => undefined,
      screenshot: async () => {
        if (state.dead) throw new Error('Target crashed');
        return Buffer.from(state.url);
      },
    } as unknown as PageDriver;
  };
  return { opened, engine: { newPage } as unknown as BrowserEngine };
}

const make = (broken = () => false) => {
  const fake = engine(broken);
  return { ...fake, pages: new BrowserPages(fake.engine, async () => undefined, () => undefined) };
};
const go = (pages: BrowserPages) => pages.run('s', (p) => p.goto('https://a.test/'));
const shot = (pages: BrowserPages) => pages.run('s', async (p) => (await p.screenshot()).toString());

describe('BrowserPages after a crash', () => {
  it('reopens the last address before the retried job', async () => {
    const { pages, opened } = make();
    await go(pages);
    opened[0]!.dead = true;
    await expect(shot(pages)).resolves.toBe('https://a.test/');
  });

  it('fails instead of returning a blank page', async () => {
    let broken = false;
    const { pages, opened } = make(() => broken);
    await go(pages);
    opened[0]!.dead = true;
    broken = true;
    await expect(shot(pages)).rejects.toThrow(/ERR_FAILED/);
  });
});
