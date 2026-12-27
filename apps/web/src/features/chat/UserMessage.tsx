import { useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { PencilIcon } from '../../shared/ui/Icons';
import type { Attachment } from './blocks';
import { retryPending, sendChat } from './connection';
import { PEER_PATH, type ClientMessage } from '@deck/shared';
import { FileIcon } from '../../shared/ui/ShapeIcons';
import type { MessageOrigin } from './blockTypes';
import { messageTime } from './messageTime';
import { useSessions } from '../sessions/sessionsStore';
import { PEER_ID } from '../../shared/api/base';
import { useNetwork } from '../devices/networkStore';
import { QuotedText } from '../reply/QuotedText';

interface Props {
  sessionId: string;
  id: string;
  text: string;
  attachments: Attachment[];
  at: string;
  origin?: MessageOrigin;
  /** An answer is being written: editing waits (the person can stop it first). */
  busy: boolean;
  pending?: boolean;
  failed?: boolean;
  retryMessage?: ClientMessage;
}

/** The person's message: a plate with a pencil that opens an editor (the chat goes back to this point). */
export function UserMessage({
  sessionId,
  id,
  text,
  attachments,
  at,
  origin,
  busy,
  pending = false,
  failed = false,
  retryMessage,
}: Props) {
  const t = useT();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(text);
  const [revert, setRevert] = useState(false);
  const openOrigin = async (): Promise<void> => {
    const currentDevice = PEER_ID ?? useNetwork.getState().status?.id;
    if (origin?.deviceId && currentDevice && origin.deviceId !== currentDevice) {
      const peer = encodeURIComponent(origin.deviceId);
      const chat = encodeURIComponent(origin.sessionId);
      window.location.assign(`${PEER_PATH}/${peer}/?chat=${chat}`);
      return;
    }
    let sessions = useSessions.getState().sessions;
    if (!sessions.some((session) => session.id === origin?.sessionId)) {
      await useSessions.getState().refresh();
      sessions = useSessions.getState().sessions;
    }
    if (origin && sessions.some((session) => session.id === origin.sessionId))
      useSessions.getState().select(origin.sessionId);
  };

  const save = (): void => {
    const next = draft.trim();
    if (next === '') return;
    sendChat(sessionId, { type: 'rewind', id, text: next, images: [], revertFiles: revert });
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="msg user editing">
        <div className="bubble edit-box">
          <textarea
            autoFocus
            rows={3}
            value={draft}
            aria-label={t('chat.edit')}
            onChange={(e) => setDraft(e.target.value)}
          />
          <label className="check">
            <input type="checkbox" checked={revert} onChange={(e) => setRevert(e.target.checked)} />
            {t('chat.edit.revert')}
          </label>
          <p className="hint">{t('chat.edit.hint')}</p>
          <div className="row">
            <button type="button" className="primary" disabled={draft.trim() === ''} onClick={save}>
              {t('chat.edit.save')}
            </button>
            <button type="button" onClick={() => setEditing(false)}>
              {t('common.cancel')}
            </button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`msg user${pending ? ' pending' : ''}`}>
      <div className="bubble">
        {attachments.length > 0 && (
          <div className="chips">
            {attachments.map((a, i) => (
              <span key={i} className="chip">
                <FileIcon size={14} kind={a.mediaType.startsWith('image/') ? 'image' : 'pdf'} />{' '}
                {a.name ?? a.mediaType}
              </span>
            ))}
          </div>
        )}
        <QuotedText text={text} />
        <div className="message-meta">
          {pending && <span className="hint">{t('chat.sending')}</span>}
          {failed && retryMessage && id.startsWith('pending-') && (
            <button
              type="button"
              onClick={() => retryPending(sessionId, Number(id.slice(8)), retryMessage)}
            >
              {t('chat.retrySend')}
            </button>
          )}
          {origin && (
            <>
              <span>{t('chat.message.relayed')}</span>
              <button type="button" className="message-origin" onClick={() => void openOrigin()}>
                {t('chat.message.openOrigin', {
                  name: origin.deviceName ? `${origin.name} · ${origin.deviceName}` : origin.name,
                })}
              </button>
            </>
          )}
          {messageTime(origin?.calledAt ?? at) && (
            <time dateTime={origin?.calledAt ?? at}>{messageTime(origin?.calledAt ?? at)}</time>
          )}
        </div>
        {!busy && (
          <button
            type="button"
            className="bubble-edit"
            aria-label={t('chat.edit')}
            title={t('chat.edit')}
            onClick={() => (setDraft(text), setRevert(false), setEditing(true))}
          >
            <PencilIcon size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
