import { useT } from '../../shared/i18n/store';
import { useSessions } from '../sessions/sessionsStore';
import { useMessageFocus } from './messageFocusStore';
import type { ChatTarget } from './orchestrationTarget';

interface Props {
  target: ChatTarget;
  /** The chat that made the call: the sender of the message to bring into view. */
  from: string;
}

/** Opens the chat a tool call acted on (archived ones too, without restoring them). */
export function OpenChatButton({ target, from }: Props) {
  const t = useT();
  const exists = useSessions((s) => s.sessions.some((x) => x.id === target.chatId));
  const open = (): void => {
    if (target.at !== null)
      useMessageFocus.getState().focus({ sessionId: target.chatId, from, at: target.at });
    useSessions.getState().select(target.chatId);
  };
  return (
    <div className="tool-actions">
      <button
        type="button"
        className="open-chat"
        disabled={!exists}
        title={exists ? undefined : t('chat.tool.openChat.gone')}
        onClick={open}
      >
        {t('chat.tool.openChat')}
      </button>
    </div>
  );
}
