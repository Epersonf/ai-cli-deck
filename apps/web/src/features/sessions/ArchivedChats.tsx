import type { Session } from '@deck/shared';
import { newestFirst } from './sessionsStore';
import { SessionRow } from './SessionRow';
import { useState } from 'react';
import { matchesQuery } from './matchesQuery';
import { useT } from '../../shared/i18n/store';

interface Props {
  sessions: readonly Session[];
  activeId: string | null;
  onPick(id: string): void;
}

export function ArchivedChats({ sessions, activeId, onPick }: Props) {
  const t = useT();
  const [query, setQuery] = useState('');
  const ordered = newestFirst([...sessions]).filter((session) => matchesQuery(query, [session.name, session.cwd, session.provider]));
  if (sessions.length === 0) return <p className="empty">{t('switcher.noArchived')}</p>;
  return (
    <>
    <input
      type="search"
      className="archived-search"
      data-testid="archived-search"
      aria-label={t('switcher.searchTerminals')}
      placeholder={t('switcher.searchTerminals')}
      value={query}
      onChange={(event) => setQuery(event.currentTarget.value)}
    />
    {ordered.length === 0 && <p className="empty">{t('switcher.noMatch')}</p>}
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
    </>
  );
}
