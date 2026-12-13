import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react';
import { useConfirm } from '../confirm/confirmStore';
import { useT } from '../../shared/i18n/store';
import { useSessions } from './sessionsStore';
import { sessionRange } from './sessionRange';
import { useSessionSelection } from './sessionSelectionStore';

export function useSessionRowSelection(
  sessionId: string,
  order: readonly string[] | undefined,
  onPick: () => void,
) {
  const t = useT();
  const ids = useSessionSelection((state) => state.ids);
  const timer = useRef<number | null>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const skipClick = useRef(false);
  const selected = ids.includes(sessionId);

  const stopPress = (): void => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    origin.current = null;
  };
  useEffect(() => () => stopPress(), []);

  const addRange = (from: string, to: string): void => {
    if (order !== undefined)
      useSessionSelection.getState().addRange(sessionRange(order, from, to), from);
  };
  const longPress = (): void => {
    if (order === undefined) return;
    const selection = useSessionSelection.getState();
    if (selection.ids.length === 0) return selection.begin(sessionId);
    if (selection.ids.includes(sessionId)) return selection.toggle(sessionId);
    const anchor = selection.anchorId ?? selection.ids[0] ?? sessionId;
    const range = sessionRange(order, anchor, sessionId);
    selection.toggle(sessionId);
    if (range.length <= 2) return;
    useConfirm.getState().ask({
      title: t('switcher.selectRangeTitle'),
      message: t('switcher.selectRangeBody', { count: range.length - 2 }),
      confirmLabel: t('switcher.selectRangeAction'),
      cancelLabel: t('switcher.selectRangeOnlyEnds'),
      danger: false,
      onConfirm: () => useSessionSelection.getState().addRange(range, anchor),
    });
  };
  const onClick = (event: MouseEvent<HTMLButtonElement>): void => {
    if (skipClick.current) {
      skipClick.current = false;
      return;
    }
    const selection = useSessionSelection.getState();
    if (order !== undefined && event.shiftKey) {
      addRange(selection.anchorId ?? useSessions.getState().activeId ?? sessionId, sessionId);
    } else if (order !== undefined && selection.ids.length > 0) selection.toggle(sessionId);
    else onPick();
  };
  const onPointerDown = (event: PointerEvent<HTMLButtonElement>): void => {
    if (order === undefined || event.button !== 0) return;
    stopPress();
    skipClick.current = false;
    origin.current = { x: event.clientX, y: event.clientY };
    timer.current = window.setTimeout(() => {
      timer.current = null;
      skipClick.current = true;
      longPress();
    }, 500);
  };
  const onPointerMove = (event: PointerEvent<HTMLButtonElement>): void => {
    const start = origin.current;
    if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) stopPress();
  };

  return {
    selected,
    selectionMode: ids.length > 0,
    onClick,
    onPointerDown,
    onPointerMove,
    stopPress,
    onPointerCancel: () => (stopPress(), (skipClick.current = false)),
  };
}
