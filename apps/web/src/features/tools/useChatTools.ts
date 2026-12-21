import { useEffect, useState } from 'react';
import type { InstallProgress } from '@deck/shared';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import type { ToolEntry, ToolProgress } from './toolEntry';
import { useServerSettings } from './useServerSettings';

const load = () => api.agentTools();

type Key = 'caveman' | 'grillMe' | 'browserHarness' | 'graphify' | 'toolDiet' | 'skillDiet';

const SKILLS: readonly Key[] = ['caveman', 'grillMe', 'browserHarness'];
const POLL_MS = 1000;

/** Caveman and Grill-me (skills), Graphify and the tool and skill diets: saved together by the server, so one change at a time. */
export function useChatTools(): ToolEntry[] {
  const t = useT();
  const { status, busy, error, loading, save, refresh } = useServerSettings(load);
  const [changed, setChanged] = useState<Key | null>(null);
  const [installing, setInstalling] = useState(false);

  // The switch request stays open until the install ends, so ask for the progress on the side.
  useEffect(() => {
    if (!installing) return;
    const timer = setInterval(refresh, POLL_MS);
    return () => clearInterval(timer);
  }, [installing, refresh]);

  const progressOf = (install: InstallProgress | undefined): ToolProgress | undefined =>
    install && install.state !== 'done'
      ? {
          percent: install.percent,
          label: t(`agentTools.progress.${install.step}`),
          lines: install.lines,
          failed: install.state === 'error',
        }
      : undefined;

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
  const graphifyProgress = progressOf(status?.installs.graphify);
  if (graphifyProgress) graphify.progress = graphifyProgress;
  if (installing) graphify.notes.push({ text: t('agentTools.graphifyInstalling'), kind: 'status' });
  if (status?.message) graphify.notes.push({ text: status.message, kind: 'error' });
  const browserHarness = entry('browserHarness', t('agentTools.browserHarnessHint'));
  const harnessProgress = progressOf(status?.installs.browserHarness);
  if (harnessProgress) browserHarness.progress = harnessProgress;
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
