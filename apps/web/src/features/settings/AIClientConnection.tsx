import { useEffect, useRef, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { getToken } from '../../shared/api/token';
import { useT } from '../../shared/i18n/store';
import type { MessageKey } from '../../shared/i18n/en';
import { integrationPrompt } from './integrationPrompt';
import { AIClientLogDialog, type LogEntry } from './AIClientLogDialog';
import { AgentPairingPanel } from './AgentPairingPanel';
import { AgentTagPanel } from './AgentTagPanel';
import { SeenClientsPanel } from './SeenClientsPanel';
import { connectionView } from './connectionView';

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
  const [log, setLog] = useState<LogEntry[]>([]);
  const [logOpen, setLogOpen] = useState(false);
  const lastLink = useRef<string | null>(null);
  /** A failed status read never discards the last confirmed state or its link; it only marks the check as delayed. */
  const delayed = (current: ClientStatus | null, cause: string): ClientStatus =>
    current && current.state !== 'unavailable'
      ? { ...current, stage: 'status-check-delayed', cause }
      : { enabled: true, state: 'starting', url: current?.url ?? null, loginUrl: null, stage: 'status-check-delayed', cause, elapsedMs: 0 };
  const refresh = async () => {
    try { setStatus(await api.aiClientStatus()); setError(''); }
    catch (reason) {
      const cause = reason instanceof Error ? reason.message : t('integrations.aiClient.statusError');
      setStatus((current) => delayed(current, cause));
    }
  };
  useEffect(() => { void refresh(); }, []);
  useEffect(() => {
    if (!status) return;
    if (status.state === 'ready' && status.url) lastLink.current = status.url;
    if (status.state === 'disabled') lastLink.current = null;
    setLog((entries) => {
      const last = entries.at(-1);
      if (last && last.state === status.state && last.stage === status.stage && last.cause === status.cause) return entries;
      return [...entries, { at: new Date().toISOString(), state: status.state, stage: status.stage, cause: status.cause }].slice(-100);
    });
  }, [status]);
  useEffect(() => {
    if (!status || ['connected', 'disabled', 'error'].includes(status.stage ?? '') || (!['helper-starting', 'helper-restarting', 'status-check-delayed', 'node-authenticating', 'tailnet-reconnecting', 'https-listener-starting', 'proxy-checking'].includes(status.stage ?? '') && status.state !== 'starting' && status.state !== 'needs-approval' && status.state !== 'https-required' && status.state !== 'ready')) return;
    const timer = window.setTimeout(() => {
      void api.aiClientStatus().then(setStatus).catch((reason: unknown) => {
        const cause = reason instanceof Error ? reason.message : t('integrations.aiClient.statusError');
        setStatus((current) => delayed(current, cause));
      });
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [status, t]);

  const enable = async () => {
    try { setStatus((current) => current ? { ...current, state: 'starting', enabled: true } : current); setStatus({ enabled: true, ...await api.enableAiClientLink() }); setError(''); }
    catch { setError(t('integrations.aiClient.linkError')); }
  };
  const disable = async () => {
    try { setStatus({ enabled: false, ...await api.disableAiClientLink() }); setError(''); }
    catch { setError(t('integrations.aiClient.linkError')); }
  };
  const [reconnecting, setReconnecting] = useState(false);
  const reconnect = async () => {
    if (reconnecting) return;
    setReconnecting(true);
    setStatus((current) => current ? { ...current, state: 'starting', enabled: true } : current);
    try { setStatus({ enabled: true, ...await api.reconnectAiClientLink() }); setError(''); }
    catch { await refresh(); setError(t('integrations.aiClient.linkError')); }
    finally { setReconnecting(false); }
  };
  const switchAccount = async () => {
    try { setStatus({ enabled: true, ...await api.switchAiClientAccount() }); setError(''); }
    catch { setError(t('integrations.aiClient.linkError')); }
  };
  const view = connectionView(status, lastLink.current);
  const link = status?.url ?? lastLink.current;
  const copy = async () => {
    if (!navigator.clipboard || !link) return setError(t('integrations.aiClient.clipboardError'));
    try { await navigator.clipboard.writeText(integrationPrompt(link)); setError(''); }
    catch { setError(t('integrations.aiClient.clipboardError')); }
  };
  const copyCurrentToken = async () => {
    const token = getToken();
    if (!token) return setError(t('integrations.aiClient.tokenUnavailable'));
    if (!navigator.clipboard) return setError(t('integrations.aiClient.clipboardError'));
    try { await navigator.clipboard.writeText(token); setError(''); }
    catch { setError(t('integrations.aiClient.clipboardError')); }
  };

  const ready = view === 'connected' && link !== null;
  const stateKey = `integrations.aiClient.${status?.state ?? 'loading'}`;
  const copyLink = async () => {
    if (!link || !navigator.clipboard) return setError(t('integrations.aiClient.clipboardError'));
    try { await navigator.clipboard.writeText(link); setError(''); }
    catch { setError(t('integrations.aiClient.clipboardError')); }
  };
  return (
    <section className="setting ai-client-connection" data-testid="ai-client-connection">
      <h3>{t('integrations.aiClient.title')}</h3>
      <p className="hint">{t('integrations.aiClient.description')}</p>
      <div className="ai-client-address">
        <p><strong data-testid="ai-client-view" data-view={view}>{t(`ai.${view}` as MessageKey)}</strong></p>
        {ready && <><p className="hint">{t('integrations.aiClient.address')}</p><code>{link}</code></>}
        {view !== 'connected' && <p className="hint">{t(stateKey as MessageKey)}</p>}
      </div>
      {status?.loginUrl && <a href={status.loginUrl} target="_blank" rel="noreferrer">{t('integrations.aiClient.openLogin')}</a>}
      <div className="ai-client-actions">
        {status && !status.enabled && status.state !== 'unavailable' && <button type="button" data-action="enable-link" onClick={() => void enable()}>{t('integrations.aiClient.enableLink')}</button>}
        {status?.enabled && <button type="button" data-action="disable-link" onClick={() => void disable()}>{t('integrations.aiClient.disableLink')}</button>}
        {status?.enabled && <button type="button" data-action="switch-account" onClick={() => void switchAccount()}>{t('ov.switchAccount')}</button>}
        {(status?.state === 'error' || status?.state === 'unavailable' || status?.state === 'not-connected' || status?.state === 'serve-inactive') && <button type="button" data-action="reconnect-link" disabled={reconnecting} onClick={() => void reconnect()}>{t('ov.reconnect')}</button>}
        <button type="button" data-action="prompt-client" disabled={!ready} onClick={() => void copy()}>{t('integrations.aiClient.copyPrompt')}</button>
        {ready && <button type="button" data-action="copy-link" onClick={() => void copyLink()}>{t('ai.copyLink')}</button>}
        <button type="button" data-action="view-log" onClick={() => setLogOpen(true)}>{t('ai.viewLog')}</button>
        {ready && <button type="button" data-action="copy-current-token" onClick={() => void copyCurrentToken()}>{t('integrations.aiClient.copyCurrentToken')}</button>}
      </div>
      {error && <p className="hint error">{error}</p>}
      {status?.enabled && <AgentPairingPanel />}
      {status?.enabled && <AgentTagPanel />}
      {status?.enabled && <SeenClientsPanel />}
      {logOpen && <AIClientLogDialog entries={log} onClose={() => setLogOpen(false)} />}
    </section>
  );
}
