// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ImageCard, downloadImage } from './ImageCard';

afterEach(() => {
  delete (window as { DeckAndroid?: unknown }).DeckAndroid;
  vi.restoreAllMocks();
});

describe('assistant image card', () => {
  it('renders the image and the download control', () => {
    const html = renderToStaticMarkup(
      <ImageCard mediaType="image/png" data="YWJj" name="duck.png" />,
    );
    expect(html).toContain('class="assistant-image"');
    expect(html).toContain('src="data:image/png;base64,YWJj"');
    expect(html).toContain('class="assistant-image-download"');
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
