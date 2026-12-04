import { useEffect, useMemo, useState } from 'react';
import type { McpServerView } from '@deck/shared';
import { mcpApi } from '../../shared/api/mcpApi';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useProfiles } from '../sessions/profilesStore';
import { mcpBody, type McpForm } from './mcpForm';

const EMPTY: McpForm = { name: '', type: 'http', target: '', pairs: '' };
const message = (e: unknown): string => (e instanceof Error ? e.message : 'failed');

/** The custom MCP servers of each Claude profile: list, add, remove. Chats pick them up on request. */
export function McpDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  const providers = useProfiles((s) => s.providers);
  const profiles = useMemo(() => providers.filter((p) => p.agent === 'claude'), [providers]);
  const [profile, setProfile] = useState<string | null>(null);
  const current = profile ?? profiles[0]?.id ?? null;
  const [servers, setServers] = useState<McpServerView[]>([]);
  const [form, setForm] = useState<McpForm>(EMPTY);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!current) return;
    mcpApi.list(current).then(setServers).catch((e: unknown) => setError(message(e)));
  }, [current]);

  const run = (job: Promise<McpServerView[]>, done?: () => void): void => {
    setError(null);
    job.then((next) => (setServers(next), done?.())).catch((e: unknown) => setError(message(e)));
  };
  const add = (): void => {
    if (current) run(mcpApi.put(current, mcpBody(form)), () => setForm(EMPTY));
  };
  const stdio = form.type === 'stdio';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal tools-dialog" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('mcp.title')} onClose={onClose} />
        <p className="hint">{t('mcp.hint')}</p>
        {profiles.length === 0 && <p className="hint">{t('mcp.noProfile')}</p>}
        {profiles.length > 1 && (
          <select
            value={current ?? ''}
            aria-label={t('mcp.profile')}
            onChange={(event) => setProfile(event.target.value)}
          >
            {profiles.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        )}
        {current && servers.length === 0 && <p className="hint">{t('mcp.none')}</p>}
        <ul className="tool-list">
          {servers.map((server) => (
            <li key={server.name} className="setting mcp-row">
              <div>
                <strong>{server.name}</strong> <small>{server.type}</small>
                <p className="hint">{server.target}</p>
              </div>
              <button
                type="button"
                onClick={() => current && run(mcpApi.remove(current, server.name))}
              >
                {t('mcp.remove')}
              </button>
            </li>
          ))}
        </ul>
        {current && (
          <form
            className="mcp-form"
            onSubmit={(event) => (event.preventDefault(), add())}
          >
            <h3>{t('mcp.add')}</h3>
            <input
              value={form.name}
              placeholder={t('mcp.name')}
              aria-label={t('mcp.name')}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
            <select
              value={form.type}
              aria-label={t('mcp.type')}
              onChange={(event) => setForm({ ...form, type: event.target.value as McpForm['type'] })}
            >
              <option value="http">HTTP</option>
              <option value="sse">SSE</option>
              <option value="stdio">{t('mcp.local')}</option>
            </select>
            <input
              value={form.target}
              placeholder={stdio ? t('mcp.command') : 'https://…/mcp'}
              aria-label={stdio ? t('mcp.command') : 'URL'}
              onChange={(event) => setForm({ ...form, target: event.target.value })}
            />
            <textarea
              rows={3}
              value={form.pairs}
              placeholder={stdio ? t('mcp.env') : t('mcp.headers')}
              aria-label={stdio ? t('mcp.env') : t('mcp.headers')}
              onChange={(event) => setForm({ ...form, pairs: event.target.value })}
            />
            <button type="submit" className="primary" disabled={form.name === '' || form.target === ''}>
              {t('mcp.addButton')}
            </button>
          </form>
        )}
        {error && <p className="hint error">{error}</p>}
        <p className="hint">{t('mcp.reloadHint')}</p>
      </div>
    </div>
  );
}
