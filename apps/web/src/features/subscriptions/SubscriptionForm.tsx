import { CHAT_EVENTS, type ChatEventName } from '@deck/shared';
import { useState, type FormEvent } from 'react';
import { subscriptionApi } from '../../shared/api/subscriptionApi';
import { useT } from '../../shared/i18n/store';
import { useIntegration } from '../integration/integrationStore';
import { sessionLabel } from '../sessions/sessionLabel';
import { useProfiles } from '../sessions/profilesStore';
import { reportFailure } from '../sessions/reportFailure';
import { useSessions } from '../sessions/sessionsStore';
import { headerLines } from './headerLines';

/** A new listener: the event, the chat, and the address to call or the script to run. */
export function SubscriptionForm({ onDone }: { onDone(): void }) {
  const t = useT();
  const sessions = useSessions((s) => s.sessions);
  const providers = useProfiles((s) => s.providers);
  const groups = useIntegration((s) => s.chats);
  const [event, setEvent] = useState<ChatEventName>('onReceiveMessage');
  const [chatId, setChatId] = useState('');
  const [kind, setKind] = useState<'url' | 'script'>('url');
  const [target, setTarget] = useState('');
  const [headers, setHeaders] = useState('');

  const save = async (submit: FormEvent): Promise<void> => {
    submit.preventDefault();
    const action = kind === 'url' ? { url: target.trim(), headers: headerLines(headers) } : { script: target.trim() };
    try {
      await subscriptionApi.add({ event, ...(chatId && { chatId }), ...action });
      onDone();
    } catch (error) {
      reportFailure(error);
    }
  };

  return (
    <form className="profile-form" onSubmit={(submit) => void save(submit)}>
      <label>
        {t('subscriptions.event')}
        <select value={event} onChange={(e) => setEvent(e.target.value as ChatEventName)}>
          {CHAT_EVENTS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label>
        {t('subscriptions.chat')}
        <select value={chatId} onChange={(e) => setChatId(e.target.value)}>
          <option value="">{t('subscriptions.allChats')}</option>
          {groups.map((chat) => (
            <option key={chat.id} value={chat.id}>{chat.title}</option>
          ))}
          {sessions.filter((s) => s.archivedAt === null).map((s) => (
            <option key={s.id} value={s.id}>{sessionLabel(s, providers)}</option>
          ))}
        </select>
      </label>
      <label>
        {t('subscriptions.action')}
        <select value={kind} onChange={(e) => setKind(e.target.value === 'script' ? 'script' : 'url')}>
          <option value="url">URL</option>
          <option value="script">{t('subscriptions.script')}</option>
        </select>
      </label>
      <label>
        {kind === 'url' ? 'URL' : t('subscriptions.script')}
        <textarea rows={2} required value={target} onChange={(e) => setTarget(e.target.value)} />
      </label>
      {kind === 'url' && (
        <label>
          {t('subscriptions.headers')}
          <textarea rows={2} autoComplete="off" spellCheck={false} value={headers} onChange={(e) => setHeaders(e.target.value)} />
        </label>
      )}
      <div className="row">
        <button type="submit" className="primary" disabled={!target.trim()}>{t('common.save')}</button>
        <button type="button" onClick={onDone}>{t('common.cancel')}</button>
      </div>
    </form>
  );
}
