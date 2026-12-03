import { useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import type { ToolEntry } from './toolEntry';
import { useServerSettings } from './useServerSettings';

const load = () => api.agentTools();

/** Caveman and Graphify: saved together by the server, so one change at a time for both. */
export function useChatTools(): ToolEntry[] {
  const t = useT();
  const { status, busy, error, save } = useServerSettings(load);
  const [changed, setChanged] = useState<'caveman' | 'graphify' | null>(null);
  const [installing, setInstalling] = useState(false);

  const set = (key: 'caveman' | 'graphify', enabled: boolean): void => {
    if (!status) return;
    setChanged(key);
    setInstalling(key === 'graphify' && enabled && !status.graphifyReady);
    const next = { caveman: status.caveman, graphify: status.graphify, [key]: enabled };
    void save(api.setAgentTools(next)).finally(() => setInstalling(false));
  };
  const entry = (key: 'caveman' | 'graphify', description: string): ToolEntry => ({
    id: key,
    name: t(`agentTools.${key}`),
    description,
    notes: error && (changed ?? 'caveman') === key ? [{ text: error, kind: 'error' }] : [],
    enabled: status?.[key] ?? false,
    disabled: !status || busy,
    toggle: (enabled) => set(key, enabled),
  });

  const graphify = entry(
    'graphify',
    t(status?.graphifyReady ? 'agentTools.graphifyReady' : 'agentTools.graphifyHint'),
  );
  if (installing) graphify.notes.push({ text: t('agentTools.graphifyInstalling'), kind: 'status' });
  if (status?.message) graphify.notes.push({ text: status.message, kind: 'error' });
  return [entry('caveman', t('agentTools.cavemanHint')), graphify];
}
