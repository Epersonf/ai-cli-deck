import { useEffect, useRef } from 'react';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';

export type SendChoice = 'steer' | 'queue';

interface Props {
  /** The agent is still answering; the question has no meaning once it is not. */
  busy: boolean;
  onPick(choice: SendChoice): void;
  /** The answer ended while the question was open: the message just goes out. */
  onEnded(): void;
  onClose(): void;
}

/** A message was sent while the agent answers: stop the answer and go next (steer), or wait (queue). */
export function SteerDialog({ busy, onPick, onEnded, onClose }: Props) {
  const t = useT();
  const ended = useRef(onEnded);
  ended.current = onEnded;
  useEffect(() => {
    if (!busy) ended.current();
  }, [busy]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('chat.steer.title')} onClose={onClose} />
        <p className="hint confirm-text">{t('chat.steer.ask')}</p>
        <button type="button" className="primary" onClick={() => onPick('steer')}>
          {t('chat.steer.steer')}
        </button>
        <button type="button" onClick={() => onPick('queue')}>
          {t('chat.steer.queue')}
        </button>
        <button type="button" onClick={onClose}>
          {t('common.cancel')}
        </button>
      </div>
    </div>
  );
}
