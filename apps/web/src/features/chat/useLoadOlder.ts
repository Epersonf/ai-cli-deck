import { useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

const NEAR_TOP_PX = 300;

interface Options {
  /** There are earlier messages to ask for. */
  more: boolean;
  /** A page is already on its way. */
  loading: boolean;
  load(): void;
  /** Identifies the first row: it changes when a page lands above the rows shown. */
  firstKey: string;
}

/**
 * Asks for earlier messages when the person scrolls near the top of the box, and keeps what they were reading
 * where it was when the page lands above it.
 */
export function useLoadOlder(box: RefObject<HTMLElement | null>, options: Options) {
  const { more, loading, load, firstKey } = options;
  const asked = useRef<{ height: number; top: number } | null>(null);

  const ask = useCallback(() => {
    const el = box.current;
    if (!el || !more || loading) return;
    asked.current = { height: el.scrollHeight, top: el.scrollTop };
    load();
  }, [box, more, loading, load]);

  const onScroll = useCallback(() => {
    if (box.current && box.current.scrollTop < NEAR_TOP_PX) ask();
  }, [box, ask]);

  useLayoutEffect(() => {
    const el = box.current;
    const before = asked.current;
    if (el && before) el.scrollTop = before.top + el.scrollHeight - before.height;
  }, [box, firstKey]);

  // The answer came back empty or failed: the next change of rows is not that page.
  useEffect(() => {
    if (!loading) asked.current = null;
  }, [loading]);

  return { onScroll, ask };
}
