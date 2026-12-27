import { useT } from '../../shared/i18n/store';
import { CloseIcon } from '../../shared/ui/ToolIcons';
import { useReply } from './replyStore';

/** Above a message box: what is being answered, with a way out. */
export function ReplyBanner({ chatId }: { chatId: string }) {
  const t = useT();
  const reply = useReply((s) => s.byId[chatId]);
  if (!reply) return null;
  return (
    <div className="reply-banner">
      <span>
        <strong>{t('reply.replyingTo', { name: reply.author })}</strong> {reply.excerpt}
      </span>
      <button type="button" aria-label={t('common.cancel')} onClick={() => useReply.getState().clear(chatId)}>
        <CloseIcon size={14} />
      </button>
    </div>
  );
}
