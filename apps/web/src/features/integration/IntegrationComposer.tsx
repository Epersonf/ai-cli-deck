import { useState, type FormEvent } from 'react';
import { integrationApi } from '../../shared/api/integrationApi';
import { useT } from '../../shared/i18n/store';
import { ReplyBanner } from '../reply/ReplyBanner';
import { useReply } from '../reply/replyStore';
import { reportFailure } from '../sessions/reportFailure';
import { mentionMatches } from './mentionMatches';

interface Props {
  chatId: string;
  members: readonly string[];
  onSent(): void;
}

/** The owner writes to the group; `@` offers the integrated clients to tag. */
export function IntegrationComposer({ chatId, members, onSent }: Props) {
  const t = useT();
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const matches = mentionMatches(text, members);

  const tag = (name: string): void => setText(`${text.slice(0, text.lastIndexOf('@'))}@${name} `);

  const send = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    if (!text.trim() || busy) return;
    setBusy(true);
    try {
      await integrationApi.send(chatId, text.trim(), useReply.getState().byId[chatId]?.id);
      useReply.getState().clear(chatId);
      setText('');
      onSent();
    } catch (error) {
      reportFailure(error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="integration-composer" onSubmit={(event) => void send(event)}>
      {matches.length > 0 && (
        <div className="mention-list">
          {matches.map((name) => (
            <button key={name} type="button" onClick={() => tag(name)}>
              @{name}
            </button>
          ))}
        </div>
      )}
      <ReplyBanner chatId={chatId} />
      <textarea
        rows={2}
        maxLength={8000}
        value={text}
        placeholder={t('integration.write')}
        aria-label={t('integration.write')}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className="primary" disabled={busy || !text.trim()}>
        {t('integration.send')}
      </button>
    </form>
  );
}
