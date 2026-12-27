import { useT } from '../../shared/i18n/store';
import { groupTitle } from './groupTitle';
import { IntegrationComposer } from './IntegrationComposer';
import { IntegrationMessageList } from './IntegrationMessageList';
import { useIntegration } from './integrationStore';
import { useIntegrationMessages } from './useIntegrationMessages';

/** A group of the owner and the integrated clients, on screen as any other chat. */
export function IntegrationPane({ chatId }: { chatId: string }) {
  const t = useT();
  const chat = useIntegration((s) => s.chats.find((entry) => entry.id === chatId));
  const { messages, members, loaded, load } = useIntegrationMessages(chatId);
  const title = groupTitle(chat, t);
  return (
    <section className="pane chat-pane" aria-label={title}>
      <div className="chat-header">
        <span className="dot idle" aria-hidden />
        <span className="group-members">{members.map((name) => `@${name}`).join(' ')}</span>
      </div>
      <IntegrationMessageList chatId={chatId} title={title} messages={messages} loaded={loaded} />
      {chat?.archived ? (
        <p className="hint group-archived">{t('integration.archived')}</p>
      ) : (
        <IntegrationComposer chatId={chatId} members={members} onSent={() => void load().catch(() => undefined)} />
      )}
    </section>
  );
}
