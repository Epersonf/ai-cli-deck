import { useT } from '../../shared/i18n/store';
import { copyText } from '../../shared/ui/copyText';
import { toast } from '../../shared/ui/toast';
import { AgentScopeBoxes } from './AgentScopeBoxes';
import type { AgentPairing } from './agentPairing';
import { usePairing } from './pairingStore';

type Ask = AgentPairing['pending'][number];

/** One agent asking to pair: the code to tell it (tap to copy), the scopes to keep, and Refuse. */
export function PairRequest({ ask, onFail }: { ask: Ask; onFail(reason: unknown): void }) {
  const t = useT();
  const kept = ask.approvedScopes ?? ask.scopes;
  const copy = (): void => void copyText(ask.code).then((done) => toast(done ? t('files.copied') : t('integrations.aiClient.clipboardError')));
  return (
    <article className="pair-card" data-testid="agent-ask">
      <header>
        <strong>{ask.name}</strong>
        <small>{ask.node.name} · {ask.node.ip}</small>
      </header>
      <p className="hint">{t('ag.code')}</p>
      <div className="pair-code-row">
        <button type="button" className="pair-code" data-testid="pair-code" aria-label={t('ag.copy')} onClick={copy}>{ask.code}</button>
        <button type="button" data-action="copy-code" onClick={copy}>{t('ag.copy')}</button>
      </div>
      <div className="pair-scopes">
        <AgentScopeBoxes asked={ask.scopes} chosen={kept} onChange={(next) => void usePairing.getState().choose(ask.id, next).catch(onFail)} />
      </div>
      <button type="button" className="pair-refuse" data-action="refuse-agent" onClick={() => void usePairing.getState().refuse(ask.id).catch(onFail)}>{t('ag.refuse')}</button>
    </article>
  );
}
