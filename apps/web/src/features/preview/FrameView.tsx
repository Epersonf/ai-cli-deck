import { proxyUrl } from '@deck/shared';
import { useEffect, useState, type FormEvent } from 'react';
import { useT } from '../../shared/i18n/store';
import { ExternalIcon, RefreshIcon } from '../../shared/ui/Icons';
import { currentUrl, usePreview } from './previewStore';

interface Props {
  /** The preview key of this tab (its address is kept in the preview store). */
  tabKey: string;
}

/**
 * A page shown natively in the device's own browser, through the deck's preview proxy (which lets any site
 * be framed). Fast, since nothing is streamed; the real browser tab is the answer for what the proxy cannot do.
 */
export function FrameView({ tabKey }: Props) {
  const t = useT();
  const state = usePreview((s) => s.byId[tabKey]);
  const url = currentUrl(state);
  const [draft, setDraft] = useState('');
  useEffect(() => setDraft(url ?? ''), [url]);
  const store = usePreview.getState();
  const src = url === null ? null : proxyUrl(url, window.location);

  const submit = (event: FormEvent): void => {
    event.preventDefault();
    store.navigate(tabKey, draft);
  };
  return (
    <>
      <form className="preview-bar" onSubmit={submit}>
        <button type="button" onClick={() => store.back(tabKey)} aria-label={t('common.back')}>
          ←
        </button>
        <button type="button" onClick={() => store.forward(tabKey)}>
          →
        </button>
        <button
          type="button"
          onClick={() => store.reload(tabKey)}
          title={t('common.refresh')}
          aria-label={t('common.refresh')}
        >
          <RefreshIcon size={16} />
        </button>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="localhost:3000 · example.com"
          inputMode="url"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
        {url !== null && (
          <a href={url} target="_blank" rel="noreferrer" title={t('preview.openExternal')}>
            <ExternalIcon />
          </a>
        )}
      </form>
      {url !== null && src === null && (
        <p className="notice error">{t('preview.frameUnavailable')}</p>
      )}
      <div className="frame-screen">
        {src !== null && (
          <iframe
            key={state?.reloadKey ?? 0}
            src={src}
            title={url ?? ''}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"
          />
        )}
      </div>
    </>
  );
}
