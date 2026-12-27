import { OWNER_NAME, type IntegrationMessage } from '@deck/shared';
import { useT } from '../../shared/i18n/store';
import { messageTime } from '../chat/messageTime';
import { MessageActions } from '../reply/MessageActions';

/** One message of the group, drawn as in any chat: the owner's on the right, the clients' on the left. */
export function IntegrationMessageRow({ chatId, message }: { chatId: string; message: IntegrationMessage }) {
  const t = useT();
  const name = (author: string): string => (author === OWNER_NAME ? t('integration.you') : author);
  const mine = message.sender.via === 'owner';
  const quote = message.replyTo && (
    <blockquote className="message-quote">
      {name(message.replyTo.author)}: {message.replyTo.excerpt}
    </blockquote>
  );
  const time = messageTime(message.at) && (
    <time className="message-time" dateTime={message.at}>
      {messageTime(message.at)}
    </time>
  );
  // Another client's text stays plain: Markdown would let it load remote pictures.
  const body = <p className="user-text">{message.text}</p>;
  return (
    <MessageActions chatId={chatId} id={message.id} author={message.sender.name} text={message.text}>
      {mine ? (
        <div className="msg user">
          <div className="bubble">
            {quote}
            {body}
            {time}
          </div>
        </div>
      ) : (
        <div className="msg assistant">
          <strong className="group-sender">
            {message.sender.name}
            {message.sender.via === 'token' && <small>{t('integration.viaToken')}</small>}
          </strong>
          {quote}
          {body}
          {time}
        </div>
      )}
    </MessageActions>
  );
}
