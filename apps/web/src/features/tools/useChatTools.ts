import { useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import type { ToolEntry } from './toolEntry';
import { useServerSettings } from './useServerSettings';

const load = () => api.agentTools();

type Key = 'caveman' | 'grillMe' | 'browserHarness' | 'graphify' | 'toolDiet' | 'skillDiet';

const SKILLS: readonly Key[] = ['caveman', 'grillMe', 'browserHarness'];

/** Caveman and Grill-me (skills), Graphify and the tool and skill diets: saved together by the server, so one change at a time. */
export function useChatTools(): ToolEntry[] {
  const t = useT();
  const { status, busy, error, loading, save } = useServerSettings(load);
  const [changed, setChanged] = useState<Key | null>(null);
  const [installing, setInstalling] = useState(false);

  const set = (key: Key, enabled: boolean): void => {
    if (!status) return;
    setChanged(key);
    setInstalling(
      (key === 'graphify' && enabled && !status.graphifyReady) ||
      (key === 'browserHarness' && enabled && !status.browserHarnessReady),
    );
    const next = {
      caveman: status.caveman,
      grillMe: status.grillMe,
      browserHarness: status.browserHarness,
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
    loading,
    disabled: !status || busy,
    toggle: (enabled) => set(key, enabled),
  });

  const graphify = entry(
    'graphify',
    t(status?.graphifyReady ? 'agentTools.graphifyReady' : 'agentTools.graphifyHint'),
  );
  if (installing) graphify.notes.push({ text: t('agentTools.graphifyInstalling'), kind: 'status' });
  if (status?.message) graphify.notes.push({ text: status.message, kind: 'error' });
  const browserHarness = entry('browserHarness', t('agentTools.browserHarnessHint'));
  if (installing && changed === 'browserHarness')
    browserHarness.notes.push({ text: t('agentTools.browserHarnessInstalling'), kind: 'status' });
  return [
    entry('caveman', t('agentTools.cavemanHint')),
    entry('grillMe', t('agentTools.grillMeHint')),
    browserHarness,
    graphify,
    entry('toolDiet', t('agentTools.toolDietHint')),
    entry('skillDiet', t('agentTools.skillDietHint')),
  ];
}
