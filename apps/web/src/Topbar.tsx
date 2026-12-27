import { ApprovalsBadge } from './features/approvals/ApprovalsBadge';
import { sessionLabel } from './features/sessions/sessionLabel';
import { useProfiles } from './features/sessions/profilesStore';
import { useActiveSession, useSessions } from './features/sessions/sessionsStore';
import { groupTitle } from './features/integration/groupTitle';
import { useIntegration } from './features/integration/integrationStore';
import { useT } from './shared/i18n/store';
import { Gear } from './shared/ui/Gear';
import { MenuIcon } from './shared/ui/Icons';
import { RemoteBadge } from './features/devices/RemoteBadge';

interface Props {
  wide: boolean;
  splitOn: boolean;
  /** The files panel only exists once there is a terminal to browse. */
  hasSession: boolean;
  switcherOpen: boolean;
  onSwitcher(): void;
  onSplit(): void;
  onSettings(): void;
}

export function Topbar({
  wide,
  splitOn,
  hasSession,
  switcherOpen,
  onSwitcher,
  onSplit,
  onSettings,
}: Props) {
  const t = useT();
  const active = useActiveSession();
  const providers = useProfiles((s) => s.providers);
  const groupId = useSessions((s) => s.groupId);
  const group = useIntegration((s) => s.chats.find((chat) => chat.id === groupId));
  return (
    <header className="topbar">
      <button
        type="button"
        className="tool"
        onClick={onSwitcher}
        title={t('topbar.sessions')}
        aria-label={t('topbar.sessions')}
        aria-expanded={switcherOpen}
      >
        <MenuIcon />
      </button>
      <RemoteBadge />
      <strong className="current-name">
        {groupId !== null ? groupTitle(group, t) : active ? sessionLabel(active, providers) : t('switcher.empty')}
      </strong>
      {wide && hasSession && groupId === null && (
        <button
          type="button"
          className={`tool${splitOn ? ' on' : ''}`}
          onClick={onSplit}
          title={t('topbar.split')}
          aria-label={t('topbar.split')}
          aria-pressed={splitOn}
        >
          <span className="icon-split" aria-hidden />
        </button>
      )}
      <button
        type="button"
        className="tool"
        onClick={onSettings}
        title={t('topbar.settings')}
        aria-label={t('topbar.settings')}
      >
        <Gear size={22} teeth={10} />
      </button>
      <ApprovalsBadge />
    </header>
  );
}
