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
  cause?: string | null | undefined;
  stage?: string | undefined;
  elapsedMs?: number | undefined;
};
type ClientStatus = LinkStatus & { enabled: boolean };

/** Controls the generic private connection for AI clients. */
export function AIClientConnection() {
  const t = useT();
  const [status, setStatus] = useState<ClientStatus | null>(null);
  const [error, setError] = useState('');
  /** A failed status read never discards the last confirmed state or its link; it only marks the check as delayed. */
  const delayed = (current: ClientStatus | null, cause: string): ClientStatus =>
    current && current.state !== 'unavailable'
      ? { ...current, stage: 'status-check-delayed', cause }
      : { enabled: false, state: 'unavailable', url: current?.url ?? null, loginUrl: null, stage: 'helper-starting', cause, elapsedMs: 0 };
  const refresh = async () => {
    try { setStatus(await api.aiClientStatus()); setError(''); }
    catch (reason) {
      const cause = reason instanceof Error ? reason.message : t('integrations.aiClient.statusError');
      setStatus((current) => delayed(current, cause));
    }
  };
  useEffect(() => { void refresh(); }, []);
  useEffect(() => {
    if (!status || ['connected', 'disabled', 'error'].includes(status.stage ?? '') || (!['helper-starting', 'helper-restarting', 'status-check-delayed', 'node-authenticating', 'tailnet-reconnecting', 'https-listener-starting', 'proxy-checking'].includes(status.stage ?? '') && status.state !== 'starting' && status.state !== 'needs-approval' && status.state !== 'https-required' && status.state !== 'ready')) return;
    const timer = window.setTimeout(() => {
      void api.aiClientStatus().then(setStatus).catch((reason: unknown) => {
        const cause = reason instanceof Error ? reason.message : t('integrations.aiClient.statusError');
        setStatus((current) => delayed(current, cause));
      });
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [status?.state, status?.stage, t]);

  const enable = async () => {
    try { setStatus((current) => current ? { ...current, state: 'starting', enabled: true } : current); setStatus({ enabled: true, ...await api.enableAiClientLink() }); setError(''); }
    catch { setError(t('integrations.aiClient.linkError')); }
  };
  const disable = async () => {
    try { setStatus({ enabled: false, ...await api.disableAiClientLink() }); setError(''); }
    catch { setError(t('integrations.aiClient.linkError')); }
  };
  const reconnect = async () => {
    try { setStatus((current) => current ? { ...current, state: 'starting', enabled: true } : current); setStatus({ enabled: true, ...await api.reconnectAiClientLink() }); setError(''); }
    catch { setError(t('integrations.aiClient.linkError')); }
  };
  const switchAccount = async () => {
    try { setStatus({ enabled: true, ...await api.switchAiClientAccount() }); setError(''); }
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
  const stageLabel = (stage: string): string => {
    const key = `ov.stage.${stage}` as MessageKey;
    return t(key) === key ? stage : t(key);
  };
  const visibleCause = status?.cause && /timed? ?out|signal timed out|aborted due to timeout/i.test(status.cause)
    ? t('ov.delayedCause')
    : status?.cause;
  return (
    <section className="setting ai-client-connection" data-testid="ai-client-connection">
      <h3>{t('integrations.aiClient.title')}</h3>
      <p className="hint">{t('integrations.aiClient.description')}</p>
      <div className="ai-client-address">
        <span>{t('integrations.aiClient.address')}</span>
        {status?.url && <code>{status.url}</code>}
        <p className="hint">{t(stateKey as MessageKey)}</p>
        {status?.stage && <p className="hint" data-testid="ai-client-stage">{stageLabel(status.stage)}{status.elapsedMs !== undefined ? ` · ${Math.floor(status.elapsedMs / 1000)}s` : ''}</p>}
        {visibleCause && <p className="hint" data-testid="ai-client-cause">{visibleCause}</p>}
      </div>
      {status?.loginUrl && <a href={status.loginUrl} target="_blank" rel="noreferrer">{t('integrations.aiClient.openLogin')}</a>}
      <div className="ai-client-actions">
        {status && !status.enabled && status.state !== 'unavailable' && <button type="button" data-action="enable-link" onClick={() => void enable()}>{t('integrations.aiClient.enableLink')}</button>}
        {status?.enabled && <button type="button" data-action="disable-link" onClick={() => void disable()}>{t('integrations.aiClient.disableLink')}</button>}
        {status?.enabled && <button type="button" data-action="switch-account" onClick={() => void switchAccount()}>{t('ov.switchAccount')}</button>}
        {(status?.state === 'error' || status?.state === 'unavailable' || status?.state === 'not-connected' || status?.state === 'serve-inactive') && <button type="button" data-action="reconnect-link" onClick={() => void reconnect()}>{t('ov.reconnect')}</button>}
        <button type="button" data-action="prompt-client" disabled={!ready} onClick={() => void copy()}>{t('integrations.aiClient.copyPrompt')}</button>
        {ready && <button type="button" data-action="copy-current-token" onClick={() => void copyCurrentToken()}>{t('integrations.aiClient.copyCurrentToken')}</button>}
      </div>
      {error && <p className="hint error">{error}</p>}
    </section>
  );
}
