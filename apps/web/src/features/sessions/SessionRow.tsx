import type { Session } from '@deck/shared';
import { useState, type FormEvent } from 'react';
import { useT } from '../../shared/i18n/store';
import { PencilIcon, TransferIcon } from '../../shared/ui/Icons';
import { KebabMenu } from '../../shared/ui/KebabMenu';
import { useFork } from './forkStore';
import { useProfiles } from './profilesStore';
import { sessionLabel } from './sessionLabel';
import { activityOf, sessionTime } from './sessionTime';
import { useSessionRowSelection } from './useSessionRowSelection';
import { useCloseSession } from './useCloseSession';
import { useSessions } from './sessionsStore';
import { ForkIcon } from '../../shared/ui/GlyphIcons';

interface Props {
  session: Session;
  index: number;
  active: boolean;
  onPick(): void;
  selectionOrder?: readonly string[];
}

/** One entry of the terminals drawer: jump, rename inline, or end the session. */
export function SessionRow({ session, index, active, onPick, selectionOrder }: Props) {
  const t = useT();
  const close = useCloseSession();
  const providers = useProfiles((s) => s.providers);
  const sideCount = useSessions((s) => s.sessions.filter((x) => x.parentId === session.id).length);
  const selection = useSessionRowSelection(session.id, selectionOrder, onPick);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');

  const save = (event: FormEvent): void => {
    event.preventDefault();
    setEditing(false);
    void useSessions
      .getState()
      .rename(session.id, name.trim() === '' ? null : name.trim())
      .catch(() => undefined);
  };

  if (editing) {
    return (
      <form className="session-rename" onSubmit={save}>
        <input
          autoFocus
          value={name}
          maxLength={60}
          placeholder={t('switcher.namePlaceholder')}
          aria-label={t('switcher.namePlaceholder')}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && setEditing(false)}
        />
        <button type="submit" className="primary">
          {t('switcher.save')}
        </button>
      </form>
    );
  }
  return (
    <>
      <button
        type="button"
        className={`session-row${active ? ' active' : ''}${selection.selected ? ' selected' : ''}`}
        data-status={session.status}
        aria-busy={session.status === 'working'}
        aria-pressed={selectionOrder !== undefined ? selection.selected : undefined}
        title={`${t(`status.${session.status}`)}${selectionOrder === undefined ? '' : ` · ${t('switcher.holdToSelect')}`}`}
        onClick={selection.onClick}
        onPointerDown={selection.onPointerDown}
        onPointerMove={selection.onPointerMove}
        onPointerUp={selection.stopPress}
        onPointerLeave={selection.stopPress}
        onPointerCancel={selection.onPointerCancel}
        onContextMenu={(event) => {
          if (selectionOrder !== undefined) event.preventDefault();
        }}
      >
        <span className={`dot session-status ${session.status}`} aria-hidden="true" />
        <span className="session-main">
          <strong>{sessionLabel(session, providers)}</strong>
          <small>{session.cwd}</small>
          <time className="session-time" dateTime={activityOf(session)}>
            {sessionTime(activityOf(session))}
          </time>
        </span>
        {sideCount > 0 && (
          <span className="badge" title={t('side.title')}>
            <ForkIcon size={14} /> {sideCount}
          </span>
        )}
        {index < 9 && <kbd>{index + 1}</kbd>}
        {selection.selectionMode && selectionOrder !== undefined && (
          <span className="session-select-mark" aria-hidden="true">
            {selection.selected ? '✓' : ''}
          </span>
        )}
      </button>
      <KebabMenu
        items={[
          {
            label: t('switcher.rename'),
            icon: <PencilIcon size={16} />,
            onSelect: () => (setName(session.name ?? ''), setEditing(true)),
          },
          {
            label: t('fork.menu'),
            icon: <TransferIcon size={16} />,
            onSelect: () => useFork.getState().open(session),
          },
          ...(session.treeParentId === null
            ? []
            : [
                {
                  label: t('switcher.tree.free'),
                  onSelect: () =>
                    void useSessions
                      .getState()
                      .freeFromTree(session.id)
                      .catch(() => undefined),
                },
              ]),
          {
            label: t(session.archivedAt ? 'chat.unarchive' : 'chat.archive'),
            onSelect: () =>
              void useSessions
                .getState()
                .archive(session.id, session.archivedAt === null)
                .catch(() => undefined),
          },
          { label: t('tabs.closeAria'), danger: true, onSelect: () => close(session) },
        ]}
      />
    </>
  );
}
