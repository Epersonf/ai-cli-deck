import type { Session } from '@deck/shared';
import { useState, type CSSProperties } from 'react';
import { useT } from '../../shared/i18n/store';
import { PlusIcon } from '../../shared/ui/Icons';
import { KebabMenu } from '../../shared/ui/KebabMenu';
import type { SessionGroup } from './groupSessions';
import { TasksSection } from '../tasks/TasksSection';
import { ProfileRename } from './ProfileRename';
import { useChatTitles } from './chatTitlesStore';
import { useProfiles } from './profilesStore';
import { chatTree } from './chatTree';
import { useCollapsed } from './collapsedStore';
import { SessionRow } from './SessionRow';
import { TreeToggle } from './TreeToggle';
import { useSessions } from './sessionsStore';
import { filterSessions } from './switcherSearch';
import { useProfileActions } from './useProfileActions';

interface Props {
  group: SessionGroup;
  onBack(): void;
  onNewSession(): void;
  onPick(session: Session): void;
}

/** Second level of the drawer: every terminal this profile ever had (live or ended), searchable by name. */
export function ProfileView({ group, onBack, onNewSession, onPick }: Props) {
  const t = useT();
  const sessions = useSessions((s) => s.sessions);
  const activeId = useSessions((s) => s.activeId);
  const providers = useProfiles((s) => s.providers);
  const titles = useChatTitles((s) => s.titles);
  const actions = useProfileActions(group, onNewSession);
  const [query, setQuery] = useState('');
  const collapsed = useCollapsed((s) => s.ids);
  const found = filterSessions(group.sessions, providers, query, titles);
  // A search lists matches flat: a hit may sit under a folded or non-matching parent.
  const rows =
    query.trim() === ''
      ? chatTree(found, collapsed, activeId)
      : found.map((session) => ({ session, depth: 0, kids: 0, collapsed: false }));
  const selectionOrder = rows.map((row) => row.session.id);
  return (
    <>
      <div className="profile-head">
        <button
          type="button"
          className="drawer-back"
          aria-label={t('switcher.back')}
          title={t('switcher.back')}
          onClick={onBack}
        >
          ←
        </button>
        {actions.editing ? (
          <ProfileRename actions={actions} />
        ) : (
          <>
            <h3 title={group.label}>{group.label}</h3>
            <KebabMenu items={actions.items} />
          </>
        )}
      </div>
      <button type="button" className="primary" onClick={onNewSession}>
        <PlusIcon size={16} /> {t('profile.newTerminal')}
      </button>
      <input
        type="search"
        className="drawer-search"
        value={query}
        placeholder={t('switcher.searchTerminals')}
        aria-label={t('switcher.searchTerminals')}
        onChange={(e) => setQuery(e.target.value)}
      />
      {group.sessions.length === 0 && <p className="empty">{t('profile.noTerminals')}</p>}
      {group.sessions.length > 0 && rows.length === 0 && (
        <p className="empty">{t('switcher.noMatch')}</p>
      )}
      <ul className="session-list">
        {rows.map(({ session, depth, kids, collapsed: folded }) => (
          <li
            key={session.id}
            className={depth > 0 ? 'tree-child' : undefined}
            style={depth > 0 ? ({ '--depth': Math.min(depth, 3) } as CSSProperties) : undefined}
          >
            {kids > 0 && <TreeToggle id={session.id} kids={kids} collapsed={folded} />}
            <SessionRow
              session={session}
              index={sessions.indexOf(session)}
              active={session.id === activeId}
              selectionOrder={selectionOrder}
              onPick={() => onPick(session)}
            />
          </li>
        ))}
      </ul>
      <TasksSection profileId={group.id} />
    </>
  );
}
