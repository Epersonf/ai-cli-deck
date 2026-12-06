import { useEffect, useMemo, useState } from 'react';
import type { McpServerView } from '@deck/shared';
import { mcpApi } from '../../shared/api/mcpApi';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useProfiles } from '../sessions/profilesStore';
import { McpAddDialog } from './McpAddDialog';

const message = (e: unknown): string => (e instanceof Error ? e.message : 'failed');

/** The custom MCP servers of each Claude profile: list and remove; adding opens its own dialog. Chats pick them up on request. */
export function McpDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  const providers = useProfiles((s) => s.providers);
  const profiles = useMemo(() => providers.filter((p) => p.agent === 'claude'), [providers]);
  const [profile, setProfile] = useState<string | null>(null);
  const current = profile ?? profiles[0]?.id ?? null;
  const [servers, setServers] = useState<McpServerView[]>([]);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!current) return;
    mcpApi.list(current).then(setServers).catch((e: unknown) => setError(message(e)));
  }, [current]);

  const run = (job: Promise<McpServerView[]>, done?: () => void): void => {
    setError(null);
    job.then((next) => (setServers(next), done?.())).catch((e: unknown) => setError(message(e)));
  };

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
        {current && (
          <button type="button" className="primary" onClick={() => setAdding(true)}>
            {t('mcp.add')}
          </button>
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
        {error && <p className="hint error">{error}</p>}
        <p className="hint">{t('mcp.reloadHint')}</p>
      </div>
      {adding && current && (
        <McpAddDialog profile={current} onSaved={setServers} onClose={() => setAdding(false)} />
      )}
    </div>
  );
}
