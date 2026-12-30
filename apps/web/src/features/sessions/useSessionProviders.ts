import { useCallback, useEffect, useRef, useState } from 'react';
import { choices, pickDefault } from './profileChoices';
import { useProfiles } from './profilesStore';
import { useSessions } from './sessionsStore';

const activeProvider = (): string => {
  const { sessions, activeId } = useSessions.getState();
  return sessions.find((session) => session.id === activeId)?.provider ?? '';
};

/** Loads available profiles with retry and refreshes again when the app resumes. */
export function useSessionProviders(profileId: string | null) {
  const [providers, setProviders] = useState(() => useProfiles.getState().providers);
  const [provider, setProvider] = useState(() => profileId ?? activeProvider());
  const [error, setError] = useState<string | null>(null);
  const requestVersion = useRef(0);
  const refreshProviders = useCallback(async (): Promise<void> => {
    const version = ++requestVersion.current;
    try {
      await useProfiles.getState().refresh();
      if (version !== requestVersion.current) return;
      const list = useProfiles.getState().providers;
      setProviders(list);
      setProvider((current) =>
        list.some((item) => item.id === current && choices([item], profileId).length > 0)
          ? current
          : pickDefault(choices(list, profileId)),
      );
      setError(null);
    } catch (reason) {
      if (version !== requestVersion.current) return;
      setError(reason instanceof Error ? reason.message : 'failed');
    }
  }, [profileId]);
  useEffect(() => {
    void refreshProviders();
    const wake = (): void => {
      if (document.visibilityState !== 'hidden') void refreshProviders();
    };
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('focus', wake);
    return () => {
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('focus', wake);
    };
  }, [refreshProviders]);
  return { providers, provider, setProvider, error, refreshProviders };
}
