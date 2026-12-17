import { useEffect, type RefObject } from 'react';
import type { Block } from './blocks';
import { focusedBlock } from './focusedBlock';
import { useMessageFocus } from './messageFocusStore';

const MARK_MS = 2500;

interface Older {
  more: boolean;
  loading: boolean;
  load(): void;
}

/**
 * Scrolls to the message another chat sent and marks it for a moment. When the message is in an
 * earlier page, pages are loaded until it shows up or there are no more.
 */
export function useFocusMessage(
  box: RefObject<HTMLElement | null>,
  sessionId: string,
  blocks: readonly Block[],
  visible: boolean,
  older: Older,
): void {
  const target = useMessageFocus((s) => (s.target?.sessionId === sessionId ? s.target : null));
  useEffect(() => {
    if (!target || !visible) return undefined;
    const block = focusedBlock(blocks, target);
    if (!block) {
      if (older.more && !older.loading) older.load();
      else if (!older.more && blocks.length > 0) useMessageFocus.getState().clear();
      return undefined;
    }
    const row = box.current?.querySelector<HTMLElement>(`[data-msg="${CSS.escape(block.id)}"]`);
    if (!row) return undefined;
    row.scrollIntoView({ block: 'center' });
    row.classList.add('msg-focus');
    useMessageFocus.getState().clear();
    const timer = setTimeout(() => row.classList.remove('msg-focus'), MARK_MS);
    return () => clearTimeout(timer);
  }, [target, blocks, visible, older, box]);
}
