import { useEffect, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';

const prompt = (baseUrl: string): string => `Integrate with ai-cli-deck as an additional chat client.
Deck base URL: ${baseUrl}
Keep Deck bound to 127.0.0.1. Publish through Tailscale Serve over HTTPS only, never Funnel. Allow only the exact MagicDNS hostname in the Deck's allowedHosts config.
Authenticate every request with x-deck-token: <current Deck access token from your credential vault>. An optional token issued in Deck Integrations can use Authorization: Bearer <integration token>. Never ask for either token in chat or include one in prompts.
Use only these APIs:
GET /api/providers, GET /api/chats, and GET /api/sessions to find agents, profiles, and chats.
POST /api/chats with {"agent":"...","profile":"...","model":"...","cwd":"..."} to create a chat.
GET /api/chats/:id and GET /api/chats/:id/events?after=N to read history and poll status.
POST /api/chats/:id/messages with {"text":"...","author":"your chosen display name"} to send a prompt. Choose any short author name that identifies you; it is only a display identity.
GET /api/files?sessionId=:id&path=... and GET /api/chats/:id/tree to read project files.
GET /api/chats/:id/git and GET /api/chats/:id/git/diff?path=... for read-only Git status and diffs.
GET /api/approvals to inspect pending approvals. POST /api/approvals/:id/decision only when the person has authorized that approval. POST /api/chats/:id/permissions/:permissionId/decision for an agent permission the person approved.
Only delete or archive chats when the person explicitly asks. Never write files, commit, push, or call command-execution routes. Keep polling bounded and report completed chats, errors, and pending approvals.`;

/** Configures the private chat API token and copies client-specific setup prompts. */
export function MuseConnection() {
  const t = useT();
  const [enabled, setEnabled] = useState(false);
  const [token, setToken] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    api.museStatus().then((status) => setEnabled(status.enabled)).catch((reason: unknown) => setError(String(reason)));
  }, []);

  const rotate = async () => {
    try {
      const issued = await api.museRotateToken();
      setToken(issued.token);
      setEnabled(true);
      setError('');
    } catch (reason) {
      setError(String(reason));
    }
  };
  const revoke = async () => {
    try {
      await api.museRevokeToken();
      setToken('');
      setEnabled(false);
      setError('');
    } catch (reason) {
      setError(String(reason));
    }
  };
  const copy = async (value: string) => {
    if (!navigator.clipboard) return setError(t('integrations.muse.clipboardError'));
    await navigator.clipboard.writeText(value);
  };
  const copyPrompt = async () => {
    if (!baseUrl.startsWith('https://')) return setError(t('integrations.muse.httpsRequired'));
    await copy(prompt(baseUrl.replace(/\/$/, '')));
  };

  return (
    <section className="setting muse-connection">
      <h3>{t('integrations.muse.title')}</h3>
      <p className="hint">{t(enabled ? 'integrations.muse.enabled' : 'integrations.muse.disabled')}</p>
      <label>
        {t('integrations.muse.url')}
        <input value={baseUrl} onChange={(event) => setBaseUrl(event.target.value)} placeholder="https://deck.tailnet.ts.net" />
      </label>
      <div className="actions">
        <button type="button" data-action="rotate" onClick={() => void rotate()}>{t('integrations.muse.rotate')}</button>
        {enabled && <button type="button" data-action="revoke" onClick={() => void revoke()}>{t('integrations.muse.revoke')}</button>}
        <button type="button" data-action="prompt-client" onClick={() => void copyPrompt()}>{t('integrations.muse.promptClient')}</button>
      </div>
      {token && <div className="setting"><p>{t('integrations.muse.tokenOnce')}</p><code>{token}</code><button type="button" onClick={() => void copy(token)}>{t('integrations.muse.copyToken')}</button></div>}
      {error && <p className="hint error">{error}</p>}
    </section>
  );
}
