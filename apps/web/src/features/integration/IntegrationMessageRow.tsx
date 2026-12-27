import { OWNER_NAME, type IntegrationMessage } from '@deck/shared';
import { useT } from '../../shared/i18n/store';
import { MessageActions } from '../reply/MessageActions';
import { sessionTime } from '../sessions/sessionTime';

/** One message of the group; holding it offers to copy or answer it. */
export function IntegrationMessageRow({ chatId, message }: { chatId: string; message: IntegrationMessage }) {
  const t = useT();
  const name = (author: string): string => (author === OWNER_NAME ? t('integration.you') : author);
  return (
    <li>
      <MessageActions chatId={chatId} id={message.id} author={message.sender.name} text={message.text}>
        <div className="integration-message">
          <span className="integration-sender">
            <strong>{message.sender.via === 'owner' ? t('integration.you') : message.sender.name}</strong>
            {message.sender.via === 'token' && <small>{t('integration.viaToken')}</small>}
            <time dateTime={message.at}>{sessionTime(message.at)}</time>
          </span>
          {message.replyTo && (
            <blockquote className="message-quote">
              {name(message.replyTo.author)}: {message.replyTo.excerpt}
            </blockquote>
          )}
          <p className="user-text">{message.text}</p>
        </div>
      </MessageActions>
    </li>
  );
}
