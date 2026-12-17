import { useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import type { ToolEntry } from './toolEntry';
import { useServerSettings } from './useServerSettings';

const load = () => api.agentTools();

type Key = 'caveman' | 'grillMe' | 'graphify' | 'toolDiet' | 'skillDiet';

const SKILLS: readonly Key[] = ['caveman', 'grillMe'];

/** Caveman and Grill-me (skills), Graphify and the tool and skill diets: saved together by the server, so one change at a time. */
export function useChatTools(): ToolEntry[] {
  const t = useT();
  const { status, busy, error, save } = useServerSettings(load);
  const [changed, setChanged] = useState<Key | null>(null);
  const [installing, setInstalling] = useState(false);

  const set = (key: Key, enabled: boolean): void => {
    if (!status) return;
    setChanged(key);
    setInstalling(key === 'graphify' && enabled && !status.graphifyReady);
    const next = {
      caveman: status.caveman,
      grillMe: status.grillMe,
      graphify: status.graphify,
      toolDiet: status.toolDiet,
      skillDiet: status.skillDiet,
      [key]: enabled,
    };
    void save(api.setAgentTools(next)).finally(() => setInstalling(false));
  };
  const entry = (key: Key, description: string): ToolEntry => ({
    id: key,
    group: SKILLS.includes(key) ? 'skills' : 'tools',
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
  return [
    entry('caveman', t('agentTools.cavemanHint')),
    entry('grillMe', t('agentTools.grillMeHint')),
    graphify,
    entry('toolDiet', t('agentTools.toolDietHint')),
    entry('skillDiet', t('agentTools.skillDietHint')),
  ];
}
