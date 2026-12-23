import { useEffect, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { AgentScopeBoxes } from './AgentScopeBoxes';
import type { AgentScope } from './agentPairing';
import { usePairing } from './pairingStore';

/** Agents asking to pair (approve with the scopes you keep, or refuse) and every agent already connected (revoke). */
export function AgentPairingPanel() {
  const t = useT();
  const state = usePairing((s) => s.state);
  const refresh = usePairing((s) => s.refresh);
  const [chosen, setChosen] = useState<Record<string, AgentScope[]>>({});
  useEffect(() => { void refresh(); }, [refresh]);
  const [error, setError] = useState<string | null>(null);
  const act = async (task: () => Promise<unknown>) => {
    setError(null);
    await task().catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Failed'));
    await refresh();
  };
  return (
    <section className="setting agent-pairing" data-testid="agent-pairing">
      <h3>{t('ag.title')}</h3>
      {state.pending.length > 0 && <p className="hint">{t('ag.pending')}</p>}
      {state.pending.map((ask) => {
        const scopes = chosen[ask.id] ?? ask.scopes;
        return (
          <div key={ask.id} className="agent-ask" data-testid="agent-ask">
            <p><strong>{ask.name}</strong> — {t('ag.node')}: {ask.node.name} ({ask.node.ip})</p>
            <p className="hint">{t('ag.code')}</p>
            <p className="pair-code" data-testid="pair-code">{ask.code}</p>
            {ask.approvedScopes === null ? (
              <>
                <AgentScopeBoxes asked={ask.scopes} chosen={scopes} onChange={(next) => setChosen({ ...chosen, [ask.id]: next })} />
                <button type="button" data-action="approve-agent" onClick={() => void act(() => api.approveAgent(ask.id, scopes))}>{t('ag.approve')}</button>
              </>
            ) : (
              <p className="notice" data-testid="agent-waiting">{t('ag.waiting')}</p>
            )}
            <button type="button" data-action="refuse-agent" onClick={() => void act(() => api.refuseAgent(ask.id))}>{t('ag.refuse')}</button>
          </div>
        );
      })}
      {state.agents.length === 0 && state.pending.length === 0 && <p className="hint">{t('ag.none')}</p>}
      {state.agents.map((agent) => (
        <div key={agent.node.id} className="agent-connected" data-testid="agent-connected">
          <p><strong>{agent.name}</strong> — {agent.node.name} ({agent.node.ip}) · {agent.scopes.join(', ') || '—'}</p>
          <button type="button" data-action="revoke-agent" onClick={() => void act(() => api.revokeAgent(agent.node.id))}>{t('ag.revoke')}</button>
        </div>
      ))}
      {error !== null && <p className="notice error">{error}</p>}
    </section>
  );
}
