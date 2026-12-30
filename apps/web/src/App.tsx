/* eslint-disable max-lines -- Existing application host stays in one composition module. */
import { useAndroidBack } from './features/layout/useAndroidBack';
import { useCallback, useEffect, useState } from 'react';
import type { PublicConfig } from '@deck/shared';
import type { DesktopUpdate } from '@deck/shared';
import { PaneTabs } from './PaneTabs';
import { Topbar } from './Topbar';
import { Workspace } from './Workspace';
import { ApprovalsPanel } from './features/approvals/ApprovalsPanel';
import { ConfirmHost } from './features/confirm/ConfirmHost';
import { PairingRequestHost } from './features/devices/PairingRequestHost';
import { SendProfileHost } from './features/devices/SendProfileHost';
import { useNetwork } from './features/devices/networkStore';
import { PEER_ID } from './shared/api/base';
import { ForkHost } from './features/sessions/ForkDialog';
import { SubscriptionsHost } from './features/subscriptions/SubscriptionsDialog';
import { MemoryHost } from './features/memory/MemoryDialog';
import { ToastHost } from './shared/ui/toast';
import { SignInHost } from './features/signin/SignInDialog';
import { ProfileDialog } from './features/sessions/ProfileDialog';
import { LoginScreen } from './features/auth/LoginScreen';
import { useLayout } from './features/layout/layoutStore';
import { useShortcuts } from './features/layout/useShortcuts';
import { NewSessionDialog } from './features/sessions/NewSessionDialog';
import { SessionSwitcher } from './features/sessions/SessionSwitcher';
import { useProfiles } from './features/sessions/profilesStore';
import { useSessions } from './features/sessions/sessionsStore';
import { SettingsDialog } from './features/settings/SettingsDialog';
import { api } from './shared/api/endpoints';
import { onUnauthorized } from './shared/api/unauthorized';
import { useMediaQuery } from './shared/ui/useMediaQuery';
import { useBackgroundPolling } from './useBackgroundPolling';

import { useChatNotifications } from './features/chat/useChatNotifications';
import { DesktopUpdateDialog } from './features/update/DesktopUpdateDialog';
import { SecretRequestDialog } from './features/secrets/SecretRequestDialog';
import { RoutinesHost } from './features/routines/RoutinesHost';
import { routineApi } from './shared/api/routineApi';

type Dialog = 'new' | 'settings' | 'switcher' | 'profile' | null;

export function App() {
  const { sessions, activeId, groupId, view, select, setView } = useSessions();
  const { layout, patch } = useLayout();
  const profiles = useProfiles((s) => s.providers);
  const [config, setConfig] = useState<PublicConfig | null>(null);
  const [desktopUpdate, setDesktopUpdate] = useState<DesktopUpdate | null>(null);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [newFor, setNewFor] = useState<string | null>(null);
  const openNew = (profileId: string | null): void => (setNewFor(profileId), setDialog('new'));
  const [locked, setLocked] = useState(false);
  const wide = useMediaQuery('(min-width: 1000px)');
  const desktopShell = window.deckDesktop !== undefined;
  const switcherOpen = desktopShell ? sidebarOpen : dialog === 'switcher';
  const closeSwitcher = (): void => (desktopShell ? setSidebarOpen(false) : setDialog(null));

  const reload = useCallback(() => {
    void routineApi.setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone).catch(() => undefined);
    api
      .config()
      .then((c) => (setConfig(c), setLocked(false)))
      .catch(() => undefined);
    for (const store of [useSessions, useProfiles, useNetwork]) {
      void store
        .getState()
        .refresh()
        .catch(() => undefined);
    }
  }, []);

  useChatNotifications(sessions, groupId === null ? activeId : null, view, select);

  // A paired deck's app is signed in through this deck: a refusal means this deck wants its login.
  useEffect(
    () => onUnauthorized(() => (PEER_ID ? window.location.assign('/') : setLocked(true))),
    [],
  );
  useEffect(reload, [reload]);
  useEffect(() => {
    window.deckDesktop?.setBusy(sessions.some((session) => session.status === 'working'));
  }, [sessions]);
  useEffect(() => window.deckDesktop?.onOpenSettings(() => setDialog('settings')), []);
  useEffect(() => {
    if (!wide || PEER_ID || config === null) return undefined;
    let current = true;
    void api
      .desktopUpdate()
      .then((status) => {
        if (current && status.available) setDesktopUpdate(status);
      })
      .catch(() => undefined);
    return () => {
      current = false;
    };
  }, [wide, config]);
  useShortcuts(
    sessions.filter((s) => s.parentId === null && s.archivedAt === null).map((s) => s.id),
    activeId,
    select,
  );
  useBackgroundPolling(locked);
  useAndroidBack(() => {
    if (locked || dialog === 'switcher') return false;
    if (dialog !== null) {
      setDialog(null);
      return true;
    }
    if (activeId === null && groupId === null) return false;
    // Files / changes: Back returns to the default chat tab first, then opens the menu.
    if (view !== 'chat') {
      setView('chat');
      return true;
    }
    setDialog('switcher');
    return true;
  });

  if (locked) return <LoginScreen onDone={reload} />;

  return (
    <div className={`app${wide ? ' wide' : ''}${window.deckDesktop ? ' desktop-shell' : ''}`}>
      <Topbar
        wide={wide}
        splitOn={layout.showRight}
        hasSession={sessions.length > 0}
        switcherOpen={switcherOpen}
        onSwitcher={() =>
          desktopShell
            ? setSidebarOpen((current) => !current)
            : setDialog((current) => (current === 'switcher' ? null : 'switcher'))
        }
        onSplit={() => patch({ showRight: !layout.showRight })}
        onSettings={() => setDialog('settings')}
      />
      <div className="app-body">
        {switcherOpen && wide && (
          <SessionSwitcher
            wide={wide}
            onNew={openNew}
            onProfile={() => setDialog('profile')}
            onClose={closeSwitcher}
          />
        )}
        <Workspace
          sessions={sessions}
          activeId={activeId}
          wide={wide}
          hasProfile={profiles.length > 0}
          onNew={() => openNew(null)}
          onProfile={() => setDialog('profile')}
        />
      </div>
      {!wide && sessions.length > 0 && groupId === null && (
        <PaneTabs
          views={['chat', 'files']}
          active={view}
          className="bottom-nav"
          onSelect={setView}
        />
      )}
      {dialog === 'new' && (
        <NewSessionDialog
          defaultCwd={config?.defaultCwd ?? null}
          profileId={newFor}
          onProfile={() => setDialog('profile')}
          onClose={() => setDialog(null)}
        />
      )}
      {switcherOpen && !wide && (
        <SessionSwitcher
          wide={wide}
          onNew={openNew}
          onProfile={() => setDialog('profile')}
          onClose={closeSwitcher}
        />
      )}
      {dialog === 'profile' && (
        <ProfileDialog
          onDone={() =>
            desktopShell ? (setDialog(null), setSidebarOpen(true)) : setDialog('switcher')
          }
          onClose={() => setDialog(null)}
        />
      )}
      {dialog === 'settings' && <SettingsDialog onClose={() => setDialog(null)} />}
      <ApprovalsPanel />
      <SecretRequestDialog />
      <ForkHost />
      <SubscriptionsHost />
      <RoutinesHost />
      <SignInHost />
      <ToastHost />
      <MemoryHost onSettings={() => setDialog('settings')} />
      <PairingRequestHost />
      <SendProfileHost />
      <ConfirmHost />
      {desktopUpdate !== null && (
        <DesktopUpdateDialog update={desktopUpdate} onClose={() => setDesktopUpdate(null)} />
      )}
    </div>
  );
}
