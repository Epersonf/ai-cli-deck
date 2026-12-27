import { useEffect, useRef } from 'react';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useAndroidBack } from '../layout/useAndroidBack';
import { IntegrationComposer } from './IntegrationComposer';
import { IntegrationMessageRow } from './IntegrationMessageRow';
import { useIntegration } from './integrationStore';
import { useIntegrationMessages } from './useIntegrationMessages';

/** Reads the integration chat that was picked, if any. */
export function IntegrationHost() {
  const openId = useIntegration((s) => s.openId);
  return openId === null ? null : <IntegrationDialog key={openId} chatId={openId} />;
}

/** The owner follows what the integrated clients say to each other, and writes to them. */
function IntegrationDialog({ chatId }: { chatId: string }) {
  const t = useT();
  const close = useIntegration((s) => s.close);
  const chat = useIntegration((s) => s.chats.find((entry) => entry.id === chatId));
  const { messages, members, load } = useIntegrationMessages(chatId);
  const end = useRef<HTMLLIElement>(null);
  useEffect(() => end.current?.scrollIntoView?.({ block: 'end' }), [messages.length]);
  useAndroidBack(() => (close(), true), 2);
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal integration-modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={chat?.title ?? t('integration.title')} onClose={close} />
        {messages.length === 0 && <p className="empty">{t('integration.noMessages')}</p>}
        <ul className="integration-messages">
          {messages.map((message) => (
            <IntegrationMessageRow key={message.position} chatId={chatId} message={message} />
          ))}
          <li ref={end} aria-hidden="true" />
        </ul>
        {chat && !chat.archived && (
          <IntegrationComposer chatId={chatId} members={members} onSent={() => void load().catch(() => undefined)} />
        )}
      </div>
    </div>
  );
}
