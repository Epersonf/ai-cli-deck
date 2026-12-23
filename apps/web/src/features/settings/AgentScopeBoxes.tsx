import { useT } from '../../shared/i18n/store';
import type { MessageKey } from '../../shared/i18n/en';
import { AGENT_SCOPES, type AgentScope } from './agentPairing';
import { FullAccessNotice } from './FullAccessNotice';

/** One checkbox per scope; the owner may untick what the agent asked for. */
export function AgentScopeBoxes({ asked, chosen, onChange }: { asked: readonly AgentScope[]; chosen: readonly AgentScope[]; onChange: (scopes: AgentScope[]) => void }) {
  const t = useT();
  return (
    <>
      {AGENT_SCOPES.filter((scope) => asked.includes(scope)).map((scope) => (
        <label key={scope}>
          <input type="checkbox" data-scope={scope} checked={chosen.includes(scope)}
            onChange={(event) => onChange(event.currentTarget.checked ? [...chosen, scope] : chosen.filter((item) => item !== scope))} />
          {t(`ag.scope.${scope}` as MessageKey)}
        </label>
      ))}
      <FullAccessNotice scopes={chosen} />
    </>
  );
}
