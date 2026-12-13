import { useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { useSessions } from './sessionsStore';
import { useSessionSelection } from './sessionSelectionStore';

export function SessionSelectionToolbar() {
  const t = useT();
  const ids = useSessionSelection((state) => state.ids);
  const [busy, setBusy] = useState(false);
  if (ids.length === 0) return null;

  const archive = async (): Promise<void> => {
    setBusy(true);
    const failed = await Promise.all(
      ids.map(async (id) => {
        try {
          await useSessions.getState().archive(id, true);
          return null;
        } catch {
          return id;
        }
      }),
    );
    useSessionSelection.getState().set(failed.filter((id): id is string => id !== null));
    setBusy(false);
  };

  return (
    <div className="session-selection-toolbar" role="toolbar">
      <span className="session-selection-count">
        {t('switcher.selectedCount', { count: ids.length })}
      </span>
      <button type="button" className="primary" disabled={busy} onClick={() => void archive()}>
        {t('switcher.archiveSelected')}
      </button>
      <button
        type="button"
        disabled={busy}
        aria-label={t('switcher.clearSelection')}
        onClick={() => useSessionSelection.getState().clear()}
      >
        {t('switcher.clearSelection')}
      </button>
    </div>
  );
}
