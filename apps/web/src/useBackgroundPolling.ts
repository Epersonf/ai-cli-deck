import { useEffect } from 'react';
import { useApprovals } from './features/approvals/approvalsStore';
import { useChatTitles } from './features/sessions/chatTitlesStore';
import { usePairing } from './features/settings/pairingStore';
import { useNetwork } from './features/devices/networkStore';
import { useSessions } from './features/sessions/sessionsStore';
import { PEER_ID } from './shared/api/base';
import { networkApi } from './shared/api/networkApi';
import { watchBattery } from './shared/power/saverStore';
import { usePolling } from './shared/ui/usePolling';
import { useLive, useLiveEvents } from './useLiveEvents';

/** With the change feed connected, polling only double-checks (removed sessions, other decks), slowly. */
const LIVE_RECHECK_MS = 60_000;

/** What the app keeps fresh while it is open (nothing while the login screen is up). */
export function useBackgroundPolling(locked: boolean): void {
  useLiveEvents(locked);
  useEffect(() => watchBattery(), []);
  useEffect(() => {
    if (locked || PEER_ID) return;
    const refresh = (): void => {
      if (document.hidden) return;
      void networkApi
        .nearby()
        .then(() => useNetwork.getState().refresh())
        .catch(() => undefined);
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => document.removeEventListener('visibilitychange', refresh);
  }, [locked]);
  const live = useLive((s) => s.live);
  const idle = Promise.resolve();
  usePolling(
    () => (locked ? idle : useSessions.getState().refresh()),
    live ? LIVE_RECHECK_MS : 5000,
  );
  usePolling(
    () => (locked ? idle : useApprovals.getState().refresh()),
    live ? LIVE_RECHECK_MS : 3000,
  );
  usePolling(() => (locked ? idle : usePairing.getState().refresh()), 4000);
  usePolling(() => (locked ? idle : useChatTitles.getState().refresh()), 20_000);
}
