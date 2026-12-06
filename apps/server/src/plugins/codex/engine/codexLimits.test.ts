import { describe, expect, it } from 'vitest';
import { parseRateLimits } from './codexLimits.js';

describe('Codex rate limits', () => {
  it('deduplicates the same limit exposed in legacy and keyed response fields', () => {
    const bucket = {
      limitId: 'codex',
      primary: { usedPercent: 4, windowDurationMins: 300, resetsAt: 123 },
      secondary: { usedPercent: 2, windowDurationMins: 10080, resetsAt: 456 },
    };
    expect(
      parseRateLimits({ rateLimits: bucket, rateLimitsByLimitId: { codex: bucket } }),
    ).toHaveLength(2);
  });
});
