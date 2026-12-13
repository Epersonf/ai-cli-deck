import type { Session } from '@deck/shared';
import { newestFirst } from './sessionsStore';
import { SessionRow } from './SessionRow';
import { useT } from '../../shared/i18n/store';

interface Props {
  sessions: readonly Session[];
  activeId: string | null;
  onPick(id: string): void;
}

export function ArchivedChats({ sessions, activeId, onPick }: Props) {
  const t = useT();
  const ordered = newestFirst([...sessions]);
  if (ordered.length === 0) return <p className="empty">{t('switcher.noArchived')}</p>;
  return (
    <ul className="session-list">
      {ordered.map((session, index) => (
        <li key={session.id}>
          <SessionRow
            session={session}
            index={index}
            active={session.id === activeId}
            onPick={() => onPick(session.id)}
          />
        </li>
      ))}
    </ul>
  );
}
