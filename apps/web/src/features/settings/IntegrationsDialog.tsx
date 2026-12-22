import { useEffect, useState } from 'react';
import type { ActiveIntegration } from '@deck/shared';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useProfiles } from '../sessions/profilesStore';
import { AIClientConnection } from './AIClientConnection';
import { ThermalGuard } from './ThermalGuard';

/** Shows the AI client access and the configured MCP servers (never skills) without exposing secret values. */
export function IntegrationsDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  const providers = useProfiles((state) => state.providers);
  const [items, setItems] = useState<ActiveIntegration[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (providers.length === 0) {
      setItems([]);
      return;
    }
    Promise.all(providers.map((provider) => api.integrations(provider.id)))
      .then((groups) =>
        setItems(groups.flat().filter((item) => item.kind === 'mcp' && item.name.trim().length > 0)),
      )
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : String(reason));
      });
  }, [providers]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal tools-dialog" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('integrations.title')} onClose={onClose} />
        <AIClientConnection />
        <ThermalGuard />
        {items.map((item) => (
          <div className="setting" key={`${item.kind}:${item.name}:${item.scope}`}>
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
        {items.length === 0 && !error && (
          <p className="hint">No real integrations are currently available.</p>
        )}
        {error && <p className="hint error">{error}</p>}
      </div>
    </div>
  );
}
