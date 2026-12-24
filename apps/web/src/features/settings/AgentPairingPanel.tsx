import { useEffect, useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { FullAccessNotice } from './FullAccessNotice';
import { RevokeButton } from './RevokeButton';
import { PairRequest } from './PairRequest';
import { usePairing } from './pairingStore';

/** Agents asking to pair (tell the code, keep the scopes, or refuse) and every agent already connected (revoke). */
export function AgentPairingPanel() {
  const t = useT();
  const state = usePairing((s) => s.state);
  const refresh = usePairing((s) => s.refresh);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { void refresh(); }, [refresh]);
  const fail = (reason: unknown): void => setError(reason instanceof Error ? reason.message : 'Failed');
  return (
    <section className="setting agent-pairing" data-testid="agent-pairing">
      <h3>{t('ag.title')}</h3>
      {state.pending.map((ask) => <PairRequest key={ask.id} ask={ask} onFail={fail} />)}
      {state.agents.length === 0 && state.pending.length === 0 && <p className="hint">{t('ag.none')}</p>}
      {state.agents.map((agent) => (
        <div key={agent.node.id} className="pair-agent" data-testid="agent-connected">
          <div className="pair-info"><strong>{agent.name}</strong><small>{agent.node.name} · {agent.node.ip} · {agent.scopes.join(', ') || '—'}</small><FullAccessNotice scopes={agent.scopes} /></div>
          <RevokeButton action="revoke-agent" onRevoke={() => void usePairing.getState().revoke(agent.node.id).catch(fail)} />
        </div>
      ))}
      {error !== null && <p className="notice error">{error}</p>}
    </section>
  );
}
