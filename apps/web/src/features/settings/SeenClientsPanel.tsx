import type { SeenClient } from '@deck/shared';
import { useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { usePolling } from '../../shared/ui/usePolling';
import { RevokeButton } from './RevokeButton';

/** The clients that use the Deck with the token or a tag, by the name they gave: they can be tagged in the groups. */
export function SeenClientsPanel() {
  const t = useT();
  const [clients, setClients] = useState<SeenClient[]>([]);
  usePolling(async () => setClients((await api.seenClients()).clients), 10000);
  const forget = (name: string): void => {
    setClients((before) => before.filter((client) => client.name !== name));
    void api.forgetClient(name).catch(() => undefined);
  };
  return (
    <section className="setting agent-pairing" data-testid="seen-clients">
      <h3>{t('ag.seen.title')}</h3>
      {clients.length === 0 && <p className="hint">{t('ag.seen.none')}</p>}
      {clients.map((client) => (
        <div key={client.name} className="pair-agent" data-testid="seen-client">
          <div className="pair-info">
            <strong>{client.name}</strong>
            <small>{client.via === 'token' ? 'Token' : 'Tag'} · {new Date(client.lastSeenAt).toLocaleString()}</small>
          </div>
          <RevokeButton action="forget-client" onRevoke={() => forget(client.name)} />
        </div>
      ))}
    </section>
  );
}
