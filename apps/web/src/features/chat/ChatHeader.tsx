import { CHAT_META, type ChatUsage, type Session } from '@deck/shared';
import { memo, useState } from 'react';
import { webhookApi } from '../../shared/api/webhookApi';
import { useT } from '../../shared/i18n/store';
import { CopyIcon } from '../../shared/ui/ToolIcons';
import { TransferIcon } from '../../shared/ui/Icons';
import { KebabMenu } from '../../shared/ui/KebabMenu';
import { useConfirm } from '../confirm/confirmStore';
import { useFork } from '../sessions/forkStore';
import { useSessions } from '../sessions/sessionsStore';
import { useMemory } from '../memory/memoryStore';
import { useSignIn } from '../signin/signInStore';
import { sideChatsOf, sideChatsSelector, useSide } from '../side/sideStore';
import { copyText } from '../settings/templateFile';
import { toast } from '../../shared/ui/toast';
import { ChatTasks } from './ChatTasks';
import type { ChatTask } from './tasks';
import { useChats } from './chatStore';
import { UsageGauge } from './UsageGauge';
import { transcript } from './transcript';
import { ForkIcon } from '../../shared/ui/GlyphIcons';
import { HeaderPopover } from './HeaderPopover';
import { sessionLabel } from '../sessions/sessionLabel';
import { useProfiles } from '../sessions/profilesStore';
import { ChatLimitsDialog } from './ChatLimitsDialog';
import { reportFailure } from '../sessions/reportFailure';

interface Props {
  session: Session;
  online: boolean;
  tasks: readonly ChatTask[];
  usage: ChatUsage | null;
}

/** The strip over a chat: where it is based, whether it is connected, and its menu. */
export const ChatHeader = memo(function ChatHeader({ session, online, tasks, usage }: Props) {
  const t = useT();
  const [limitsOpen, setLimitsOpen] = useState(false);
  const ask = useConfirm((x) => x.ask);
  const sideCount = useSessions((s) => sideChatsOf(s.sessions, session.id).length);
  const sideChats = useSessions(sideChatsSelector(session.id));
  const providers = useProfiles((s) => s.providers);
  const isMain = session.parentId === null;
  const marked = session.meta[CHAT_META.webhook] === 'true';
  const config = useChats((s) => s.byId[session.id]?.config);
  const busy = useChats((s) => s.byId[session.id]?.busy ?? false);
  const openSide = (): void =>
    void useSide
      .getState()
      .start(session.id)
      .catch((e: unknown) =>
        ask({
          title: t('side.title'),
          message: e instanceof Error ? e.message : 'failed',
          confirmLabel: t('common.close'),
          cancelLabel: t('common.cancel'),
          onConfirm: () => undefined,
        }),
      );
  return (
    <div className="chat-header">
      <span className={`dot ${session.status}${online ? '' : ' offline'}`} aria-hidden />
      <span className="chat-cwd" title={session.cwd}>
        {session.cwd}
      </span>
      {!online && <span className="chat-offline">{t('chat.reconnecting')}</span>}
      <UsageGauge
        usage={usage}
        sessionId={session.id}
        canCompact={Boolean(config?.chatId) && (config?.canCompact ?? config?.agent === 'claude')}
        nativeCompact={config?.features?.compaction === 'native' || config?.agent === 'codex'}
        busy={busy || !online}
        compacting={config?.compacting ?? false}
      />
      <ChatTasks sessionId={session.id} tasks={tasks} />
      {sideCount > 0 && sideCount === 1 && (
        <button
          type="button"
          className="header-pop-btn"
          title={t('side.title')}
          onClick={() => useSide.getState().openChild(sideChats[0]!.id)}
        >
          <ForkIcon size={16} /> <span className="badge">{sideCount}</span>
        </button>
      )}
      {sideCount > 1 && (
        <HeaderPopover
          label={`${t('side.title')} (${sideCount})`}
          title={t('side.title')}
          closeOnContentClick
        >
          <div className="side-chat-choices">
            {sideChats.map((child, index) => (
              <button
                key={child.id}
                type="button"
                onClick={() => useSide.getState().openChild(child.id)}
              >
                {index + 1}. {sessionLabel(child, providers)}
              </button>
            ))}
          </div>
        </HeaderPopover>
      )}
      <KebabMenu
        items={[
          { label: t('ov.chatTitle'), onSelect: () => setLimitsOpen(true) },
          {
            label: t('memory.title'),
            onSelect: () => useMemory.getState().show(session.provider),
          },
          { label: t('signin.menu'), onSelect: () => useSignIn.getState().open(session.provider) },
          {
            label: t('chat.copyAll'),
            icon: <CopyIcon size={16} />,
            onSelect: () =>
              void copyText(transcript(useChats.getState().byId[session.id]?.blocks ?? []))
                .then(() => toast(t('files.copied')))
                .catch(() => undefined),
          },
          {
            label: t(marked ? 'webhook.unmark' : 'webhook.mark'),
            onSelect: () => void webhookApi.mark(session.id, !marked).catch(() => undefined),
          },
          ...(isMain
            ? [
                {
                  label: t(session.archivedAt ? 'chat.unarchive' : 'chat.archive'),
                  onSelect: () =>
                    void useSessions
                      .getState()
                      .archive(session.id, session.archivedAt === null)
                      .catch(reportFailure),
                },
                { label: t('side.menu'), onSelect: openSide },
                {
                  label: t('fork.menu'),
                  icon: <TransferIcon size={16} />,
                  onSelect: () => useFork.getState().open(session),
                },
              ]
            : []),
        ]}
      />
      {limitsOpen && <ChatLimitsDialog chatId={session.id} onClose={() => setLimitsOpen(false)} />}
    </div>
  );
});
