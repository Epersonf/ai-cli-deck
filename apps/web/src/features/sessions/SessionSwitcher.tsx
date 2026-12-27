import { useAndroidBack } from '../layout/useAndroidBack';
import { useMemo, useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { usePolling } from '../../shared/ui/usePolling';
import { useTasks } from '../tasks/tasksStore';
import { useMemory } from '../memory/memoryStore';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { groupSessions } from './groupSessions';
import { PeerShortcuts } from '../devices/PeerShortcuts';
import { ProfileList } from './ProfileList';
import { ProfileView } from './ProfileView';
import { useProfiles } from './profilesStore';
import { useSessions } from './sessionsStore';
import { ArchivedChats } from './ArchivedChats';
import { SessionSelectionToolbar } from './SessionSelectionToolbar';
import { useSessionSelection } from './sessionSelectionStore';
import { INTEGRATION_AGENT } from '@deck/shared';
import { IntegrationSection } from '../integration/IntegrationSection';
import { IntegrationView } from '../integration/IntegrationView';

interface Props {
  wide: boolean;
  onNew(profileId: string | null): void;
  onProfile(): void;
  onClose(): void;
}

/**
 * Side drawer in two levels: the profiles first (searchable), then the terminals of the one you open.
 * Keeping them apart stops the list from turning into one long mix of every terminal ever started.
 */
export function SessionSwitcher({ wide, onNew, onProfile, onClose }: Props) {
  const t = useT();
  const { sessions, select, activeId } = useSessions();
  const clearSelection = useSessionSelection((state) => state.clear);
  const providers = useProfiles((s) => s.providers);
  const visibleGroups = useMemo(
    () =>
      groupSessions(
        providers,
        sessions.filter((session) => session.archivedAt === null),
      ),
    [providers, sessions],
  );
  // Reopening the drawer lands on the profile of the terminal you are in; "back" shows all profiles.
  usePolling(() => useTasks.getState().refresh(), 4000); // tasks change while the drawer is open
  const [openId, setOpenId] = useState<string | null>(() => {
    if (useSessions.getState().groupId !== null) return INTEGRATION_AGENT;
    return sessions.find((s) => s.id === activeId)?.provider ?? null;
  });
  const [showArchived, setShowArchived] = useState(false);
  // A profile that was deleted while open drops back to the list.
  const open = visibleGroups.find((g) => g.id === openId) ?? null;
  const integration = openId === INTEGRATION_AGENT;
  useAndroidBack(() => {
    if (!open && !integration) return false;
    setOpenId(null);
    return true;
  }, 1);
  const close = (): void => (clearSelection(), onClose());
  const newIn = (id: string): void => (close(), onNew(id));
  const pick = (id: string): void => {
    select(id);
    if (!wide) close();
  };
  return (
    <div className={`drawer-backdrop${wide ? ' desktop-session-sidebar' : ''}`} onClick={close}>
      <aside className="drawer" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('switcher.profiles')} onClose={close} />
        <SessionSelectionToolbar />
        {!showArchived && open && (
          <button
            type="button"
            className="drawer-archived-button"
            onClick={() => (clearSelection(), setOpenId(null), setShowArchived(true))}
          >
            {t('switcher.archived')}
          </button>
        )}
        {showArchived ? (
          <>
            <div className="archived-heading">
              <button
                type="button"
                className="drawer-back"
                onClick={() => (clearSelection(), setShowArchived(false))}
              >
                {t('common.back')}
              </button>
              <h3>{t('switcher.archived')}</h3>
            </div>
            <ArchivedChats
              sessions={sessions.filter((session) => session.archivedAt !== null)}
              activeId={activeId}
              onPick={pick}
            />
          </>
        ) : open ? (
          <ProfileView
            group={open}
            onBack={() => setOpenId(null)}
            onNewSession={() => newIn(open.id)}
            onPick={(session) => pick(session.id)}
          />
        ) : integration ? (
          <IntegrationView
            onBack={() => setOpenId(null)}
            onPick={(id) => {
              useSessions.getState().openGroup(id);
              if (!wide) close();
            }}
          />
        ) : (
          <>
            <button type="button" className="primary" onClick={() => (close(), onProfile())}>
              {t('switcher.newProfile')}
            </button>
            <div className="drawer-action-row">
              <button type="button" onClick={() => (onClose(), useMemory.getState().show(null))}>
                {t('memory.title')}
              </button>
              <button
                type="button"
                onClick={() => (clearSelection(), setOpenId(null), setShowArchived(true))}
              >
                {t('switcher.archived')}
              </button>
            </div>
            <ProfileList
              groups={visibleGroups}
              onOpen={(id) => (setShowArchived(false), setOpenId(id))}
              onNewSession={newIn}
              onPick={(session) => pick(session.id)}
            />
            <IntegrationSection onOpen={() => (clearSelection(), setOpenId(INTEGRATION_AGENT))} />
            <PeerShortcuts />
          </>
        )}
      </aside>
    </div>
  );
}
