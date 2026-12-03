import type { AuthInfo } from '@deck/shared';

export function opencodeAccounts(output: string): Array<{ provider: string; name: string }> {
  try {
    const parsed: unknown = JSON.parse(output);
    const rows = Array.isArray(parsed) ? parsed : [];
    return rows.flatMap((item) => {
      if (!item || typeof item !== 'object') return [];
      const value = item as Record<string, unknown>;
      const provider =
        typeof value['provider'] === 'string'
          ? value['provider']
          : typeof value['providerID'] === 'string'
            ? value['providerID']
            : '';
      if (!provider) return [];
      const name =
        typeof value['name'] === 'string'
          ? value['name']
          : typeof value['account'] === 'string'
            ? value['account']
            : '';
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
