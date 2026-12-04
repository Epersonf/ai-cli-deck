import type { TabKind } from './previewTabs';
import { useT } from '../../shared/i18n/store';

interface Props {
  onPick(kind: TabKind): void;
}

/** The two ways to open a tab: a native frame (fast), or the deck's real browser (runs anything). */
export function NewTabMenu({ onPick }: Props) {
  const t = useT();
  return (
    <div className="preview-tab-menu" role="menu">
      <button type="button" role="menuitem" onClick={() => onPick('frame')}>
        {t('preview.modeFrame')}
        <small>{t('preview.modeFrameHint')}</small>
      </button>
      <button type="button" role="menuitem" onClick={() => onPick('browser')}>
        {t('preview.modeBrowser')}
        <small>{t('preview.modeBrowserHint')}</small>
      </button>
    </div>
  );
}
