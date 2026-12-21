import { useCallback, useEffect, useState } from 'react';

const reason = (error: unknown): string => (error instanceof Error ? error.message : String(error));

/** A group of switches kept by the server: loads them once and applies one change at a time. */
export function useServerSettings<T>(load: () => Promise<T>) {
  const [status, setStatus] = useState<T | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    load()
      .then((value) => alive && setStatus(value))
      .catch((e: unknown) => alive && setError(reason(e)));
    return () => {
      alive = false;
    };
  }, [load]);
  /** Reads the settings again without touching `busy`, e.g. to follow an install that runs on the server. */
  const refresh = useCallback(() => {
    load().then(setStatus).catch(() => undefined);
  }, [load]);
  /** Resolves true when the server accepted the change. */
  const save = (change: Promise<T>): Promise<boolean> => {
    setBusy(true);
    setError(null);
    return change
      .then((value) => (setStatus(value), true))
      .catch((e: unknown) => (setError(reason(e)), false))
      .finally(() => setBusy(false));
  };
  return { status, busy, error, loading: status === null && error === null, save, refresh };
}
