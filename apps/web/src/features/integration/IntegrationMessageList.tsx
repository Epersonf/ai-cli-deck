import type { IntegrationMessage } from '@deck/shared';
import { useRef } from 'react';
import { useT } from '../../shared/i18n/store';
import { Gear } from '../../shared/ui/Gear';
import { useStickToBottom } from '../chat/useStickToBottom';
import { IntegrationMessageRow } from './IntegrationMessageRow';

interface Props {
  chatId: string;
  title: string;
  messages: readonly IntegrationMessage[];
  loaded: boolean;
}

/** The group's conversation, scrolled to its end while the person reads the end. */
export function IntegrationMessageList({ chatId, title, messages, loaded }: Props) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const { onScroll, away, jump } = useStickToBottom(box, messages, true);
  return (
    <div className="chat-scroll-wrap">
      <div className="chat-scroll" ref={box} onScroll={onScroll}>
        <div className="chat-column">
          {loaded && messages.length === 0 && (
            <div className="chat-empty">
              <Gear size={72} teeth={12} className="spin" />
              <h2>{title}</h2>
              <p>{t('integration.noMessages')}</p>
            </div>
          )}
          {messages.map((message) => (
            <IntegrationMessageRow key={message.position} chatId={chatId} message={message} />
          ))}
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
