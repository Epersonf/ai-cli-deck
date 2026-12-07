// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('splash', () => {
  const html = readFileSync(join(import.meta.dirname, '../index.html'), 'utf8');
  const page = new DOMParser().parseFromString(html, 'text/html');

  it('shows a labelled gear inside the root until the app replaces it', () => {
    const splash = page.querySelector('#root > .splash');
    expect(splash?.getAttribute('aria-label')).toBe('Loading CLI Deck');
    expect(splash?.querySelector('svg')).not.toBeNull();
  });
});
