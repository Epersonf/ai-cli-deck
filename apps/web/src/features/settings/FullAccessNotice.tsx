import { useT } from '../../shared/i18n/store';
import type { AgentScope } from './agentPairing';

/** Says what full access is wherever it is offered, approved or in force; renders nothing without it. */
export function FullAccessNotice({ scopes }: { scopes: readonly AgentScope[] }) {
  const t = useT();
  if (!scopes.includes('full')) return null;
  return <p className="notice error" data-testid="full-access-notice">{t('ag.full.warning')}</p>;
}
