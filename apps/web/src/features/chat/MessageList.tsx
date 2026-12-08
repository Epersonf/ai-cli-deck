import { useRef, type ReactNode } from 'react';
import { useT } from '../../shared/i18n/store';
import { Gear } from '../../shared/ui/Gear';
import type { Block } from './blocks';
import { MessageRow } from './MessageRow';
import { OlderButton } from './OlderButton';
import { TodoPanel } from './TodoPanel';
import { useLoadOlder } from './useLoadOlder';
import { useStickToBottom } from './useStickToBottom';

interface Props {
  sessionId: string;
  blocks: readonly Block[];
  busy: boolean;
  empty: ReactNode;
  /** Earlier messages kept on the server: asked for at the top of the list. */
  older: { more: boolean; loading: boolean; load(): void };
}

/** The conversation, scrolled to its end while the person reads the end. */
export function MessageList({ sessionId, blocks, busy, empty, older }: Props) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const { onScroll: keepEnd, away, jump } = useStickToBottom(box, blocks);
  const first = blocks[0];
  const { onScroll: loadEarlier, ask } = useLoadOlder(box, {
    ...older,
    firstKey: first ? `${first.kind}-${first.id}` : '',
  });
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
