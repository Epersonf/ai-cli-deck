import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import type { ToolEntry } from './toolEntry';
import { useServerSettings } from './useServerSettings';

const load = () => api.tokenSaving();

/** RTK: shorter command output for the agents that have a hook for it. */
export function useRtkTool(): ToolEntry {
  const t = useT();
  const { status, busy, error, loading, save } = useServerSettings(load);
  const notes: ToolEntry['notes'] = [];
  if (status?.enabled)
    notes.push({
      text: t('tokenSaving.supported', { agents: status.supportedAgents.join(', ') }),
    });
  if (status?.message) notes.push({ text: status.message, kind: 'error' });
  if (status?.enabled && !status.binaryReady) notes.push({ text: t('tokenSaving.buildRequired') });
  if (error) notes.push({ text: error, kind: 'error' });
  return {
    id: 'rtk',
    group: 'tools',
    name: t('tokenSaving.name'),
    description: t('tokenSaving.hint'),
    notes,
    enabled: status?.enabled ?? false,
    loading,
    disabled: !status || busy,
    toggle: (enabled) => void save(api.setTokenSaving(enabled)),
  };
}
