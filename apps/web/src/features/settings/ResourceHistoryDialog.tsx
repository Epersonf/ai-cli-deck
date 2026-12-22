import type { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { newestFirst } from './auditOrder';

type Entry = Awaited<ReturnType<typeof api.resourceAudit>>['entries'][number];

/** Every recorded settings change on its own screen, ordered by time (newest first). */
export function ResourceHistoryDialog({ entries, onClose }: { entries: readonly Entry[]; onClose(): void }) {
  const t = useT();
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('ov.historyTitle')} onClose={onClose} />
        <ol data-testid="settings-history">
          {newestFirst(entries).map((entry, index) => (
            <li key={`${entry.at}:${entry.target}:${index}`} className="hint">
              {new Date(entry.at).toLocaleString()} · {entry.actor} · {entry.scope}{entry.scope === 'chat' ? ` ${entry.target}` : ''} · {Object.entries(entry.changed).map(([key, value]) => `${key}: ${String(value.before)} → ${String(value.after)}`).join(', ')}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
