import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import type { AccountLimit } from '../../../domain/agent.js';
import type { UsageCredit } from '@deck/shared';
import type { ProviderUsageSnapshot } from '../../../domain/provider.js';
import { killTree } from '../../../infrastructure/process/killTree.js';
import { resolveCodex } from './codexBin.js';
import { windowOf } from './codexRollout.js';

const TIMEOUT_MS = 30_000;
type Json = Record<string, unknown>;
const obj = (v: unknown): Json | null =>
  typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Json) : null;
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

/** All quota buckets in an `account/rateLimits/read` response, including provider-added buckets. */
export function parseRateLimits(result: unknown): AccountLimit[] {
  const root = obj(result);
  const legacy = obj(root?.['rateLimits']);
  const buckets =
    obj(root?.['rateLimitsByLimitId']) ??
    (legacy ? { [str(legacy['limitId']) || 'codex']: legacy } : {});
  return Object.entries(buckets).flatMap(([bucketId, raw]): AccountLimit[] => {
    const bucket = obj(raw);
    if (!bucket) return [];
    const name = str(bucket['limitName']) || bucketId;
    return ['primary', 'secondary'].flatMap((windowName): AccountLimit[] => {
      const windowData = obj(bucket[windowName]);
      const used = num(windowData?.['usedPercent']);
      const minutes = num(windowData?.['windowDurationMins']);
      if (!windowData || used === null || minutes === null) return [];
      const resets = num(windowData['resetsAt']);
      const window = windowOf(minutes);
      return [
        {
          ...window,
          key: `${bucketId}:${windowName}`,
          label: name === 'codex' ? window.label : `${name} · ${window.label}`,
          used: Math.min(1, Math.max(0, used / 100)),
          resetsAt: resets === null ? null : new Date(resets * 1000).toISOString(),
        },
      ];
    });
  });
}

/** Remaining ChatGPT workspace credits, when this account's server returns a numeric balance. */
export function parseRateCredits(result: unknown): UsageCredit[] {
  const root = obj(result);
  const buckets = obj(root?.['rateLimitsByLimitId']);
  const rows: unknown[] = [];
  const rootCredits = root?.['credits'];
  if (Array.isArray(rootCredits)) rows.push(...rootCredits);
  else if (rootCredits && typeof rootCredits === 'object') rows.push(rootCredits);
  for (const raw of Object.values(buckets ?? {})) {
    const credits = obj(raw)?.['credits'];
    if (Array.isArray(credits)) rows.push(...credits);
    else if (credits && typeof credits === 'object') rows.push(credits);
  }
  const legacyCredits = obj(root?.['rateLimits'])?.['credits'];
  if (Array.isArray(legacyCredits)) rows.push(...legacyCredits);
  else if (legacyCredits && typeof legacyCredits === 'object') rows.push(legacyCredits);
  return rows.flatMap((raw, index): UsageCredit[] => {
    const credit = obj(raw);
    if (!credit) return [];
    const rawAmount =
      credit['remaining'] ?? credit['balance'] ?? credit['amount'] ?? credit['available'];
    const amount =
      num(rawAmount) ??
      (typeof rawAmount === 'string' && rawAmount.trim() !== '' ? num(Number(rawAmount)) : null);
    if (amount === null) return [];
    const currency = str(credit['currency']) || 'USD';
    return [
      {
        key: str(credit['id']) || `openai-credit-${index}`,
        label: str(credit['label']) || str(credit['title']) || 'OpenAI credits',
        amount,
        currency,
      },
    ];
  });
}

/** Reads provider-signed-in Codex quota and workspace-credit details without sending a model prompt. */
export function codexUsage(env: Record<string, string>): Promise<ProviderUsageSnapshot> {
  const merged = { ...(process.env as Record<string, string>), ...env };
  const bin = resolveCodex(merged);
  const child = spawn(bin.command, [...bin.prefix, 'app-server'], { env: merged, stdio: 'pipe' });
  return new Promise((resolve) => {
    const done = (usage: ProviderUsageSnapshot): void => {
      clearTimeout(timer);
      killTree(child);
      resolve(usage);
    };
    const timer = setTimeout(() => done({ limits: [], credits: [] }), TIMEOUT_MS);
    timer.unref();
    child.on('error', () => done({ limits: [], credits: [] }));
    child.on('close', () => done({ limits: [], credits: [] }));
    child.stdin.on('error', () => undefined);
    createInterface({ input: child.stdout }).on('line', (line) => {
      try {
        const message = obj(JSON.parse(line));
        if (message?.['id'] === 2) {
          const result = message['result'];
          done({ limits: parseRateLimits(result), credits: parseRateCredits(result) });
        }
      } catch {
        // Ignore unrelated non-JSON output.
      }
    });
    const send = (message: Json): void => void child.stdin.write(`${JSON.stringify(message)}\n`);
    send({
      id: 1,
      method: 'initialize',
      params: { clientInfo: { name: 'ai-cli-deck', version: '1' } },
    });
    send({ method: 'initialized' });
    send({ id: 2, method: 'account/rateLimits/read', params: null });
  });
}

export async function codexLimits(env: Record<string, string>): Promise<AccountLimit[]> {
  return (await codexUsage(env)).limits;
}
