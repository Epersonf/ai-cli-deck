// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { ImageCard, downloadImage } from './ImageCard';

afterEach(() => {
  delete (window as { DeckAndroid?: unknown }).DeckAndroid;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('assistant image card', () => {
  it('renders the image and the download control', () => {
    const html = renderToStaticMarkup(
      <ImageCard sessionId="s1" imageId="i1" mediaType="image/png" data="YWJj" name="duck.png" />,
    );
    expect(html).toContain('class="assistant-image"');
    expect(html).toContain('src="data:image/png;base64,YWJj"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');
    expect(html).toContain('class="assistant-image-download"');
  });

  it('opens captured screenshots in a fullscreen dialog', async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(
      <ImageCard sessionId="s1" imageId="shot" mediaType="image/jpeg" data="YWJj" name="Browser screenshot" />,
    ));
    await act(async () => (host.querySelector('.assistant-image-expand') as HTMLButtonElement).click());
    expect(host.querySelector('dialog[aria-modal="true"] img')?.getAttribute('src'))
      .toBe('data:image/jpeg;base64,YWJj');
    await act(async () => root.unmount());
  });

  it('requests image bytes only when its card approaches the viewport', async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    let reveal: IntersectionObserverCallback | undefined;
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: IntersectionObserverCallback) { reveal = callback; }
      observe = vi.fn();
      disconnect = vi.fn();
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = '';
      thresholds = [];
    });
    vi.spyOn(api, 'chatImage').mockResolvedValue({ mediaType: 'image/png', data: 'YWJj', name: 'chart.png' });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(
      <ImageCard sessionId="s1" imageId="i1" mediaType="image/png" data="" name="chart.png" />,
    ));
    expect(api.chatImage).not.toHaveBeenCalled();
    expect(host.querySelector('img')).toBeNull();
    await act(async () => {
      reveal?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    });
    expect(api.chatImage).toHaveBeenCalledWith('s1', 'i1');
    expect(host.querySelector('img')?.getAttribute('loading')).toBe('lazy');
    await act(async () => root.unmount());
  });

  it('hands the bytes to Android when the chat is viewed in the app', () => {
    const saveBase64 = vi.fn();
    (window as { DeckAndroid?: unknown }).DeckAndroid = { saveBase64 };
    downloadImage('duck.png', 'image/png', 'YWJj');
    expect(saveBase64).toHaveBeenCalledWith('duck.png', 'image/png', 'YWJj');
  });

  it('downloads a blob in an ordinary browser', () => {
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:duck');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => undefined);
    downloadImage('duck.png', 'image/png', 'YWJj');
    expect(create).toHaveBeenCalledWith(expect.objectContaining({ type: 'image/png' }));
    expect(click).toHaveBeenCalledOnce();
  });
});
