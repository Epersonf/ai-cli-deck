import type { Session } from '@deck/shared';
import { useRef, type CSSProperties } from 'react';
import { ChatPane } from './features/chat/ChatPane';
import { FilesPanel } from './features/files/FilesPanel';
import { IntegrationPane } from './features/integration/IntegrationPane';
import { useLayout } from './features/layout/layoutStore';
import { Splitter } from './features/layout/Splitter';
import { SidePane } from './features/side/SidePane';
import { useSessions, type View } from './features/sessions/sessionsStore';
import { mountedSessions } from './mountedSessions';
import { useT } from './shared/i18n/store';
import { Gear } from './shared/ui/Gear';
import { CloseIcon } from './shared/ui/ToolIcons';

interface Props {
  sessions: readonly Session[];
  activeId: string | null;
  wide: boolean;
  hasProfile: boolean;
  onNew(): void;
  onProfile(): void;
}

export function Workspace({ sessions: all, activeId, wide, hasProfile, onNew, onProfile }: Props) {
  const t = useT();
  const sessions = mountedSessions(all, activeId);
  const root = useRef<HTMLElement>(null);
  const view = useSessions((s) => s.view);
  const groupId = useSessions((s) => s.groupId);
  const { layout, patch } = useLayout();
  const split = groupId === null && wide && layout.showRight && sessions.length > 0;
  const children = sessions.filter((s) => s.parentId !== null);
  const mains = sessions.filter((s) => s.parentId === null);
  const visibleChats =
    activeId !== null && children.some((child) => child.id === activeId)
      ? [...mains, ...children.filter((child) => child.id === activeId)]
      : mains;

  const showing = (id: string, pane: View): boolean => {
    if (groupId !== null || id !== activeId) return false;
    if (!wide) return view === pane;
    return pane === 'chat' || (layout.showRight && layout.rightView === pane);
  };
  const columns: CSSProperties | undefined = split
    ? { gridTemplateColumns: `${layout.ratio}fr 10px ${1 - layout.ratio}fr` }
    : undefined;

  return (
    <main className={`workspace${split ? ' split' : ''}`} ref={root} style={columns}>
      <div className="col-left">
        {groupId !== null && <IntegrationPane key={groupId} chatId={groupId} />}
        {visibleChats.map((s) => (
          <ChatPane key={s.id} sessionId={s.id} visible={showing(s.id, 'chat')} />
        ))}
      </div>
      {split && (
        <Splitter
          container={root}
          ratio={layout.ratio}
          label={t('layout.resize')}
          onRatio={(ratio) => patch({ ratio })}
        />
      )}
      <div className="col-right">
        {split && (
          <div className="right-header">
            <span className="right-title">{t('nav.files')}</span>
            <button
              type="button"
              className="tool"
              aria-label={t('layout.closePanel')}
              title={t('layout.closePanel')}
              onClick={() => patch({ showRight: false })}
            >
              <CloseIcon size={16} />
            </button>
          </div>
        )}
        {visibleChats.map((s) => (
          <FilesPanel key={`f${s.id}`} sessionId={s.id} visible={showing(s.id, 'files')} />
        ))}
      </div>
      {children.map((child) => (
        <SidePane key={child.id} child={child} parentActive={groupId === null && child.parentId === activeId} />
      ))}
      {all.length === 0 && groupId === null && (
        <div className="welcome">
          <Gear size={96} teeth={14} className="spin" />
          <h1>Deck</h1>
          <p>{t('app.welcome')}</p>
          <button type="button" className="primary" onClick={hasProfile ? onNew : onProfile}>
            {hasProfile ? t('app.start') : t('switcher.newProfile')}
          </button>
        </div>
      )}
    </main>
  );
}
