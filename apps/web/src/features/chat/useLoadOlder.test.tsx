// @vitest-environment jsdom
import { act, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { useLoadOlder } from './useLoadOlder';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

interface Props {
  more: boolean;
  loading: boolean;
  firstKey: string;
  load(): void;
}

function Box(props: Props) {
  const box = useRef<HTMLDivElement>(null);
  const { onScroll } = useLoadOlder(box, props);
  return <div ref={box} onScroll={onScroll} data-testid="box" />;
}

/** A scroll box whose size and position the test sets (jsdom has no layout). */
function mount(initial: Props) {
  const host = document.createElement('div');
  const root = createRoot(host);
  act(() => root.render(<Box {...initial} />));
  const box = host.firstElementChild as HTMLDivElement;
  let height = 1000;
  Object.defineProperty(box, 'scrollHeight', { get: () => height });
  return {
    box,
    grow: (to: number) => (height = to),
    render: (props: Props) => act(() => root.render(<Box {...props} />)),
    scrollTo: (top: number) => {
      box.scrollTop = top;
      act(() => void box.dispatchEvent(new Event('scroll')));
    },
  };
}

const idle = (load = vi.fn()): Props => ({ more: true, loading: false, firstKey: 'user-a', load });

describe('loading earlier messages while scrolling up', () => {
  it('asks near the top, once, and not when nothing is left or one is coming', () => {
    const view = mount(idle());
    const load = vi.fn();
    view.render(idle(load));
    view.scrollTo(900);
    expect(load).not.toHaveBeenCalled();
    view.scrollTo(100);
    expect(load).toHaveBeenCalledOnce();
    view.render({ ...idle(load), loading: true });
    view.scrollTo(50);
    view.render({ ...idle(load), more: false });
    view.scrollTo(40);
    expect(load).toHaveBeenCalledOnce();
  });

  it('keeps what was being read in place when the page lands above it', () => {
    const view = mount(idle());
    const load = vi.fn();
    view.render(idle(load));
    view.scrollTo(100);
    view.render({ ...idle(load), loading: true });
    view.grow(1800); // 800 px of earlier messages were added above
    view.render({ ...idle(load), firstKey: 'user-old' });
    expect(view.box.scrollTop).toBe(900);
  });

  it('leaves the position alone when the chat changes without an asked page', () => {
    const none = { ...idle(), more: false };
    const view = mount(none);
    view.scrollTo(100);
    view.grow(1800);
    view.render({ ...none, firstKey: 'user-other' });
    expect(view.box.scrollTop).toBe(100);
  });
});
