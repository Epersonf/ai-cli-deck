import type { ProviderInfo } from '@deck/shared';

/** Retries transient startup failures and empty provider lists while the local Deck wakes. */
export async function loadProviders(
  fetch: () => Promise<ProviderInfo[]>,
  wait: (milliseconds: number) => Promise<void>,
  attempts = 7,
): Promise<ProviderInfo[]> {
  let result: ProviderInfo[] = [];
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      result = await fetch();
      if (result.length > 0) return result;
    } catch {
      if (attempt + 1 === attempts) throw new Error('Unable to load profiles');
    }
    if (attempt + 1 < attempts) await wait(Math.min(500 * 2 ** attempt, 5_000));
  }
  return result;
}
