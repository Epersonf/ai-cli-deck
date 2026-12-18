// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MarkdownImage } from './MarkdownImage';

describe('MarkdownImage', () => {
  afterEach(() => vi.restoreAllMocks());

  it('does not create an image until its placeholder enters the viewport', async () => {
    let reveal: IntersectionObserverCallback | undefined;
    const observe = vi.fn();
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: IntersectionObserverCallback) { reveal = callback; }
      observe = observe;
      disconnect = vi.fn();
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = '';
      thresholds = [];
    });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<MarkdownImage source="data:image/png;base64,AAAA" alt="chart" />));
    expect(host.querySelector('img')).toBeNull();
    expect(observe).toHaveBeenCalledOnce();
    await act(async () => reveal?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
    expect(host.querySelector('img')?.getAttribute('loading')).toBe('lazy');
    expect(host.querySelector('img')?.getAttribute('decoding')).toBe('async');
    await act(async () => root.unmount());
  });
});
