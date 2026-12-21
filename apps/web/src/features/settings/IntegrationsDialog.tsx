import { useEffect, useState } from 'react';
import type { ActiveIntegration } from '@deck/shared';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useProfiles } from '../sessions/profilesStore';
import { AIClientConnection } from './AIClientConnection';

/** Shows configured MCP servers and Deck skills without exposing secret values. */
export function IntegrationsDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  const providers = useProfiles((state) => state.providers);
  const [profile, setProfile] = useState<string>('');
  const [items, setItems] = useState<ActiveIntegration[]>([]);
  const [error, setError] = useState<string | null>(null);
  const current = profile || providers[0]?.id || '';

  useEffect(() => {
    if (!current) return;
    api
      .integrations(current)
      .then(setItems)
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : String(reason));
      });
  }, [current]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal tools-dialog" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('integrations.title')} onClose={onClose} />
        {providers.length > 1 && (
          <select
            aria-label={t('integrations.profile')}
            value={current}
            onChange={(event) => setProfile(event.target.value)}
          >
            {providers.map((provider) => (
              <option key={provider.id} value={provider.id}>
                {provider.label}
              </option>
            ))}
          </select>
        )}
        <AIClientConnection />
        {items.map((item) => (
          <div className="setting" key={`${item.kind}:${item.name}`}>
            <strong>{item.name}</strong>{' '}
            <small>
              {item.kind} · {t(`integrations.state.${item.state}`)}
            </small>
            <p className="hint">{item.detail}</p>
            {item.secrets.length > 0 && (
              <p className="hint">
                {t('integrations.secretNames', { names: item.secrets.join(', ') })}
              </p>
            )}
          </div>
        ))}
        {items.length === 0 && !error && <p className="hint">{t('integrations.empty')}</p>}
        {error && <p className="hint error">{error}</p>}
      </div>
    </div>
  );
}
