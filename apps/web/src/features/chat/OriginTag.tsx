import type { ChatOrigin } from '@deck/shared';
import { useT } from '../../shared/i18n/store';
import { useSessions } from '../sessions/sessionsStore';

/** "Message from chat X": says which chat sent it, and opens that chat when it still exists. */
export function OriginTag({ origin }: { origin: ChatOrigin }) {
  const t = useT();
  const exists = useSessions((s) => s.sessions.some((x) => x.id === origin.sessionId));
  const label = t('chat.fromOther', { name: origin.name });
  return (
    <button
      type="button"
      className="origin-tag"
      disabled={!exists}
      title={`${t('chat.fromOther.open')} (${new Date(origin.at).toLocaleString()})`}
      onClick={() => useSessions.getState().select(origin.sessionId)}
    >
      {label}
    </button>
  );
}
