import { INTEGRATION_LIMITS } from '@deck/shared';
import { useState, type KeyboardEvent } from 'react';
import { integrationApi } from '../../shared/api/integrationApi';
import { useT } from '../../shared/i18n/store';
import { MicButton } from '../chat/MicButton';
import { SendButton } from '../chat/SendButton';
import { SuggestList } from '../chat/SuggestList';
import { useDraftText } from '../chat/useDraftText';
import { ReplyBanner } from '../reply/ReplyBanner';
import { useReply } from '../reply/replyStore';
import { reportFailure } from '../sessions/reportFailure';
import { useMentions } from './useMentions';

interface Props {
  chatId: string;
  members: readonly string[];
  onSent(): void;
}

const coarse = (): boolean => window.matchMedia?.('(pointer: coarse)').matches ?? false;

/** The message box of a group: the chat's own, with `@` to tag an integrated client. */
export function IntegrationComposer({ chatId, members, onSent }: Props) {
  const t = useT();
  const [text, setText] = useDraftText(chatId);
  const [busy, setBusy] = useState(false);
  const mentions = useMentions(text, members, setText);
  const empty = busy || text.trim() === '';

  const send = async (): Promise<void> => {
    if (empty) return;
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

  const onKey = (event: KeyboardEvent): void => {
    if (mentions.onKey(event)) return;
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || coarse()) return;
    event.preventDefault();
    void send();
  };

  return (
    <div className="composer">
      {mentions.items.length > 0 && <SuggestList items={mentions.items} index={mentions.index} onPick={mentions.pick} />}
      <ReplyBanner chatId={chatId} />
      <div className="composer-row">
        <textarea
          rows={1}
          maxLength={INTEGRATION_LIMITS.text}
          value={text}
          placeholder={t('integration.write')}
          aria-label={t('integration.write')}
          enterKeyHint="send"
          onChange={(event) => setText(event.target.value)}
          onKeyDown={onKey}
        />
        <MicButton onText={(said) => setText((now) => (now.trim() === '' ? said : `${now.trimEnd()} ${said}`))} />
        <SendButton busy={false} empty={empty} onSend={() => void send()} onStop={() => undefined} />
      </div>
    </div>
  );
}
