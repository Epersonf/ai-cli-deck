import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react';

const HOLD_MS = 500;
/** A finger that moves more than this is scrolling, not holding. */
const SLACK = 10;

/** Press and hold (or right click) on an element, without also clicking what is under the finger. */
export function useLongPress(open: (x: number, y: number) => void) {
  const timer = useRef<number | undefined>(undefined);
  const from = useRef({ x: 0, y: 0 });
  const held = useRef(false);
  const stop = (): void => window.clearTimeout(timer.current);
  useEffect(() => stop, []);
  return {
    onPointerDown(event: PointerEvent): void {
      held.current = false;
      if (event.button !== 0) return;
      const x = event.clientX;
      const y = event.clientY;
      from.current = { x, y };
      stop();
      timer.current = window.setTimeout(() => ((held.current = true), open(x, y)), HOLD_MS);
    },
    onPointerMove(event: PointerEvent): void {
      if (Math.hypot(event.clientX - from.current.x, event.clientY - from.current.y) > SLACK) stop();
    },
    onPointerUp: stop,
    onPointerCancel: stop,
    onContextMenu(event: MouseEvent): void {
      event.preventDefault();
      stop();
      if (!held.current) open(event.clientX, event.clientY);
      held.current = true;
    },
    onClickCapture(event: MouseEvent): void {
      if (!held.current) return;
      held.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
  };
}
