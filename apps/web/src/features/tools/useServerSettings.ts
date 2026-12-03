import { useEffect, useState } from 'react';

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
  const save = (change: Promise<T>): Promise<void> => {
    setBusy(true);
    setError(null);
    return change
      .then(setStatus)
      .catch((e: unknown) => setError(reason(e)))
      .finally(() => setBusy(false));
  };
  return { status, busy, error, save };
}
