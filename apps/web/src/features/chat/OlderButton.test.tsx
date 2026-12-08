// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { OlderButton } from './OlderButton';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('the "earlier messages" button', () => {
  const host = document.createElement('div');
  afterEach(() => host.replaceChildren());

  function show(loading: boolean) {
    const onClick = vi.fn();
    const root = createRoot(host);
    act(() => root.render(<OlderButton loading={loading} onClick={onClick} />));
    const button = host.querySelector('button') as HTMLButtonElement;
    return { button, onClick, unmount: () => act(() => root.unmount()) };
  }

  it('asks for the earlier messages when pressed', () => {
    const { button, onClick, unmount } = show(false);
    expect(button.disabled).toBe(false);
    act(() => button.click());
    expect(onClick).toHaveBeenCalledOnce();
    unmount();
  });

  it('waits, and cannot be pressed again, while they are coming', () => {
    const { button, onClick, unmount } = show(true);
    expect(button.disabled).toBe(true);
    act(() => button.click());
    expect(onClick).not.toHaveBeenCalled();
    unmount();
  });
});
