import type { AuthInfo } from '@deck/shared';

/** The first of these fields that holds text. */
const firstText = (value: Record<string, unknown>, keys: readonly string[]): string => {
  for (const key of keys) {
    const found = value[key];
    if (typeof found === 'string' && found !== '') return found;
  }
  return '';
};

/**
 * The saved accounts. OpenCode 2.4 lists integrations, each with its `connections`; only a saved
 * credential is an account (an environment key is not). Older versions listed provider/name rows.
 */
export function opencodeAccounts(output: string): Array<{ provider: string; name: string }> {
  try {
    const parsed: unknown = JSON.parse(output);
    const rows = Array.isArray(parsed) ? parsed : [];
    return rows.flatMap((item) => {
      if (!item || typeof item !== 'object') return [];
      const value = item as Record<string, unknown>;
      if (Array.isArray(value['connections'])) {
        const provider = firstText(value, ['id']);
        return (value['connections'] as unknown[]).flatMap((connection) => {
          const found = connection as Record<string, unknown> | null;
          return provider && found?.['type'] === 'credential'
            ? [{ provider, name: firstText(found, ['label', 'id']) }]
            : [];
        });
      }
      const provider = firstText(value, ['provider', 'providerID']);
      return provider ? [{ provider, name: firstText(value, ['name', 'account']) }] : [];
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
