import type { ProviderInfo, TemplateInfo } from '@deck/shared';
import { create } from 'zustand';
import { api } from '../../shared/api/endpoints';
import { loadProviders } from './loadProviders';

interface ProfilesState {
  /** Every launchable entry: built-in CLIs, configured ones and user profiles. */
  providers: ProviderInfo[];
  /** What profiles can be made from: the built-in templates plus imported ones. */
  templates: TemplateInfo[];
  refresh(): Promise<void>;
  refreshTemplates(): Promise<void>;
}

const pause = (milliseconds: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

/** The request in flight: callers that arrive meanwhile share it instead of asking the server again. */
let loading: Promise<void> | null = null;

export const useProfiles = create<ProfilesState>()((set, get) => ({
  providers: [],
  templates: [],
  refresh() {
    loading ??= loadProviders(() => api.providers(), pause)
      .then((list) => {
        // An empty answer means the server was not ready: keep what is already on screen.
        if (list.length > 0 || get().providers.length === 0) set({ providers: list });
      })
      .finally(() => {
        loading = null;
      });
    return loading;
  },
  async refreshTemplates() {
    set({ templates: await api.templates() });
  },
}));
