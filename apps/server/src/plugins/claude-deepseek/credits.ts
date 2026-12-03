import type { UsageCredit } from '@deck/shared';

/** Reads DeepSeek's published balance endpoint; it does not send a model request. */
export async function deepseekCredits(apiKey: string | undefined): Promise<UsageCredit[]> {
  if (!apiKey) return [];
  try {
    const response = await fetch('https://api.deepseek.com/user/balance', {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return [];
    const body: unknown = await response.json();
    if (
      !body ||
      typeof body !== 'object' ||
      !Array.isArray((body as Record<string, unknown>)['balance_infos'])
    )
      return [];
    return (body as { balance_infos: unknown[] }).balance_infos.flatMap((item, i) => {
      if (!item || typeof item !== 'object') return [];
      const row = item as Record<string, unknown>;
      const amount = Number(row['total_balance']);
      const currency = typeof row['currency'] === 'string' ? row['currency'] : '';
      if (!Number.isFinite(amount) || !currency) return [];
      return [
        { key: `deepseek-${currency}-${i}`, label: `DeepSeek · ${currency}`, amount, currency },
      ];
    });
  } catch {
    return [];
  }
}
