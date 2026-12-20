import { useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { useSessions } from './sessionsStore';
import { useSessionSelection } from './sessionSelectionStore';
import { useConfirm } from '../confirm/confirmStore';

export function SessionSelectionToolbar() {
  const t = useT();
  const ids = useSessionSelection((state) => state.ids);
  const ask = useConfirm((state) => state.ask);
  const [busy, setBusy] = useState(false);
  if (ids.length === 0) return null;

  const apply = async (action: 'archive' | 'delete'): Promise<void> => {
    setBusy(true);
    const failed: string[] = [];
    for (const id of ids) {
      try {
        if (action === 'archive') await useSessions.getState().archive(id, true);
        else await useSessions.getState().remove(id);
      } catch {
        failed.push(id);
      }
    }
    await useSessions
      .getState()
      .refresh()
      .catch(() => undefined);
    useSessionSelection.getState().set(failed);
    setBusy(false);
  };
  const deleteSelected = (): void =>
    ask({
      title: t('switcher.deleteSelectedTitle'),
      message: t('switcher.deleteSelectedBody', { count: String(ids.length) }),
      confirmLabel: t('switcher.deleteSelectedAction'),
      cancelLabel: t('common.cancel'),
      danger: true,
      onConfirm: () => void apply('delete'),
    });

  return (
    <div className="session-selection-toolbar" role="toolbar">
      <span className="session-selection-count">
        {t('switcher.selectedCount', { count: ids.length })}
      </span>
      <button
        type="button"
        className="primary"
        disabled={busy}
        onClick={() => void apply('archive')}
      >
        {t('switcher.archiveSelected')}
      </button>
      <button type="button" className="danger" disabled={busy} onClick={deleteSelected}>
        {t('switcher.deleteSelected')}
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
