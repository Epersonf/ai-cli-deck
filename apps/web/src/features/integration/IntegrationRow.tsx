import { useState, type FormEvent } from 'react';
import type { IntegrationEntry } from '../../shared/api/integrationApi';
import { GENERAL_CHAT_ID } from '@deck/shared';
import { useT } from '../../shared/i18n/store';
import { KebabMenu } from '../../shared/ui/KebabMenu';
import { useConfirm } from '../confirm/confirmStore';
import { reportFailure } from '../sessions/reportFailure';
import { sessionTime } from '../sessions/sessionTime';
import { useSessions } from '../sessions/sessionsStore';
import { groupTitle } from './groupTitle';
import { useIntegration } from './integrationStore';

/** One integration chat: read it, rename, archive or delete it. */
export function IntegrationRow({ chat, onPick }: { chat: IntegrationEntry; onPick(): void }) {
  const t = useT();
  const [name, setName] = useState<string | null>(null);
  const active = useSessions((s) => s.groupId === chat.id);

  const save = (event: FormEvent): void => {
    event.preventDefault();
    const title = name?.trim();
    setName(null);
    if (title) void useIntegration.getState().rename(chat.id, title).catch(reportFailure);
  };

  const remove = (): void =>
    useConfirm.getState().ask({
      title: t('integration.deleteTitle'),
      message: t('integration.deleteBody'),
      confirmLabel: t('switcher.deleteSelectedAction'),
      cancelLabel: t('common.cancel'),
      danger: true,
      onConfirm: () => void useIntegration.getState().remove(chat.id).catch(reportFailure),
    });

  if (name !== null) {
    return (
      <form className="session-rename" onSubmit={save}>
        <input
          autoFocus
          value={name}
          maxLength={60}
          aria-label={t('switcher.rename')}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && setName(null)}
        />
        <button type="submit" className="primary">
          {t('switcher.save')}
        </button>
      </form>
    );
  }
  return (
    <>
      <button type="button" className={`session-row${active ? ' active' : ''}`} onClick={onPick}>
        <span className="dot session-status idle" aria-hidden="true" />
        <span className="session-main">
          <strong>{groupTitle(chat, t)}</strong>
          <time className="session-time" dateTime={chat.lastMessageAt ?? chat.createdAt}>
            {sessionTime(chat.lastMessageAt ?? chat.createdAt)}
          </time>
        </span>
      </button>
      {chat.id !== GENERAL_CHAT_ID && <KebabMenu
        items={[
          { label: t('switcher.rename'), onSelect: () => setName(chat.title) },
          {
            label: t(chat.archived ? 'chat.unarchive' : 'chat.archive'),
            onSelect: () => void useIntegration.getState().archive(chat.id, !chat.archived).catch(reportFailure),
          },
          { label: t('integration.delete'), danger: true, onSelect: remove },
        ]}
      />}
    </>
  );
}
