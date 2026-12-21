import { useEffect, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { getToken } from '../../shared/api/token';
import { useT } from '../../shared/i18n/store';
import type { MessageKey } from '../../shared/i18n/en';
import { integrationPrompt } from './integrationPrompt';

type LinkStatus = {
  state: 'unavailable' | 'disabled' | 'starting' | 'needs-approval' | 'not-connected' | 'serve-inactive' | 'https-required' | 'ready' | 'error';
  url: string | null;
  loginUrl: string | null;
};
type ClientStatus = LinkStatus & { enabled: boolean };

/** Controls the generic private connection for AI clients. */
export function AIClientConnection() {
  const t = useT();
  const [status, setStatus] = useState<ClientStatus | null>(null);
  const [error, setError] = useState('');
  const refresh = async () => {
    try { setStatus(await api.aiClientStatus()); setError(''); }
    catch { setStatus({ enabled: false, state: 'unavailable', url: null, loginUrl: null }); setError(t('integrations.aiClient.statusError')); }
  };
  useEffect(() => { void refresh(); }, []);
  useEffect(() => {
    if (status?.state !== 'starting' && status?.state !== 'needs-approval' && status?.state !== 'https-required') return;
    const timer = window.setTimeout(() => {
      void api.aiClientStatus().then(setStatus).catch(() => setError(t('integrations.aiClient.statusError')));
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [status?.state, t]);

  const enable = async () => {
    try { setStatus((current) => current ? { ...current, state: 'starting', enabled: true } : current); setStatus({ enabled: true, ...await api.enableAiClientLink() }); setError(''); }
    catch { setError(t('integrations.aiClient.linkError')); }
  };
  const disable = async () => {
    try { setStatus({ enabled: false, ...await api.disableAiClientLink() }); setError(''); }
    catch { setError(t('integrations.aiClient.linkError')); }
  };
  const copy = async () => {
    if (!navigator.clipboard || !status?.url) return setError(t('integrations.aiClient.clipboardError'));
    try { await navigator.clipboard.writeText(integrationPrompt(status.url)); setError(''); }
    catch { setError(t('integrations.aiClient.clipboardError')); }
  };
  const copyCurrentToken = async () => {
    const token = getToken();
    if (!token) return setError(t('integrations.aiClient.tokenUnavailable'));
    if (!navigator.clipboard) return setError(t('integrations.aiClient.clipboardError'));
    try { await navigator.clipboard.writeText(token); setError(''); }
    catch { setError(t('integrations.aiClient.clipboardError')); }
  };

  const ready = status?.state === 'ready' && status.url !== null;
  const stateKey = `integrations.aiClient.${status?.state ?? 'loading'}`;
  return (
    <section className="setting ai-client-connection" data-testid="ai-client-connection">
      <h3>{t('integrations.aiClient.title')}</h3>
      <p className="hint">{t('integrations.aiClient.description')}</p>
      <div className="ai-client-address">
        <span>{t('integrations.aiClient.address')}</span>
        {status?.url && <code>{status.url}</code>}
        <p className="hint">{t(stateKey as MessageKey)}</p>
      </div>
      {status?.loginUrl && <a href={status.loginUrl} target="_blank" rel="noreferrer">{t('integrations.aiClient.openLogin')}</a>}
      <div className="ai-client-actions">
        {status && !status.enabled && status.state !== 'unavailable' && <button type="button" data-action="enable-link" onClick={() => void enable()}>{t('integrations.aiClient.enableLink')}</button>}
        {status?.enabled && <button type="button" data-action="disable-link" onClick={() => void disable()}>{t('integrations.aiClient.disableLink')}</button>}
        <button type="button" data-action="prompt-client" disabled={!ready} onClick={() => void copy()}>{t('integrations.aiClient.copyPrompt')}</button>
        {ready && <button type="button" data-action="copy-current-token" onClick={() => void copyCurrentToken()}>{t('integrations.aiClient.copyCurrentToken')}</button>}
      </div>
      {error && <p className="hint error">{error}</p>}
    </section>
  );
}
