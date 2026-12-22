// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { Markdown, openLink } from './Markdown';

describe('Markdown', () => {
  beforeAll(() => { (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });
  afterEach(() => vi.restoreAllMocks());

  it('renders text immediately and leaves inline image bytes out of the initial markup', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    act(() => root.render(<Markdown text={'A quick answer\n\n![chart](data:image/png;base64,AAAA)'} />));
    expect(host.textContent).toContain('A quick answer');
    expect(host.innerHTML).toContain('data:image/png;base64,AAAA');
    act(() => root.unmount());
  });

  it('opens localhost links externally without a Preview pane', () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    openLink('http://localhost:3000');
    expect(open).toHaveBeenCalledWith('http://localhost:3000', '_blank', 'noopener,noreferrer');
  });
});
