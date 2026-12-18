import { useCallback, useRef, useState, type ReactNode } from 'react';
import { useT } from '../../shared/i18n/store';
import { Gear } from '../../shared/ui/Gear';
import type { Block } from './blocks';
import { MessageRow } from './MessageRow';
import { OlderButton } from './OlderButton';
import { TodoPanel } from './TodoPanel';
import { useFocusMessage } from './useFocusMessage';
import { useLoadOlder } from './useLoadOlder';
import { useStickToBottom } from './useStickToBottom';

interface Props {
  sessionId: string;
  visible: boolean;
  blocks: readonly Block[];
  busy: boolean;
  empty: ReactNode;
  /** Earlier messages kept on the server: asked for at the top of the list. */
  older: { more: boolean; loading: boolean; load(): void };
}

/** The conversation, scrolled to its end while the person reads the end. */
export function MessageList({ sessionId, visible, blocks, busy, empty, older }: Props) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const [openToolId, setOpenToolId] = useState<string | null>(null);
  const { onScroll: keepEnd, away, jump } = useStickToBottom(box, blocks, visible);
  const first = blocks[0];
  const { onScroll: loadEarlier, ask } = useLoadOlder(box, {
    ...older,
    firstKey: first ? `${first.kind}-${first.id}` : '',
  });
  useFocusMessage(box, sessionId, blocks, visible, older);
  const toggleTool = useCallback(
    (id: string): void => setOpenToolId((current) => (current === id ? null : id)),
    [],
  );
  return (
    <div className="chat-scroll-wrap">
      <div className="chat-scroll" ref={box} onScroll={() => (keepEnd(), loadEarlier())}>
        <div className="chat-column">
          {older.more && <OlderButton loading={older.loading} onClick={ask} />}
          <TodoPanel blocks={blocks} />
          {blocks.length === 0 && empty}
          {blocks.map((block) => (
            <MessageRow
              key={`${block.kind}-${block.id}`}
              block={block}
              sessionId={sessionId}
              busy={busy}
              openToolId={openToolId}
              toggleTool={toggleTool}
            />
          ))}
          {busy && (
            <div className="working" role="status" aria-label={t('chat.working')}>
              <Gear size={30} teeth={9} className="working-gear" />
              <Gear size={18} teeth={7} className="working-gear back" />
            </div>
          )}
        </div>
      </div>
      {away && (
        <button type="button" className="jump-latest" onClick={jump}>
          ↓ {t('chat.jump')}
        </button>
      )}
    </div>
  );
}
