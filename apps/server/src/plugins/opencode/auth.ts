import type { AuthInfo } from '@deck/shared';

/** The first of these fields that holds text (OpenCode renamed them between versions). */
const firstText = (value: Record<string, unknown>, keys: readonly string[]): string => {
  for (const key of keys) {
    const found = value[key];
    if (typeof found === 'string' && found !== '') return found;
  }
  return '';
};

export function opencodeAccounts(output: string): Array<{ provider: string; name: string }> {
  try {
    const parsed: unknown = JSON.parse(output);
    const rows = Array.isArray(parsed) ? parsed : [];
    return rows.flatMap((item) => {
      if (!item || typeof item !== 'object') return [];
      const value = item as Record<string, unknown>;
      const provider = firstText(value, ['integrationID', 'provider', 'providerID']);
      if (!provider) return [];
      const name = firstText(value, ['label', 'name', 'account']);
      return [{ provider, name }];
    });
  } catch {
    return [];
  }
}

export function opencodeAuth(
  answer: { code: number | null; output: string } | null,
  apiKey = false,
): AuthInfo {
  if (apiKey) return { state: 'signed-in', via: 'OpenCode Console API key', account: null };
  if (!answer) return { state: 'unknown', via: null, account: null };
  try {
    const accounts = opencodeAccounts(answer.output);
    return accounts.length
      ? { state: 'signed-in', via: 'OpenCode', account: null }
      : { state: 'signed-out', via: null, account: null };
  } catch {
    return { state: 'unknown', via: null, account: null };
  }
}
