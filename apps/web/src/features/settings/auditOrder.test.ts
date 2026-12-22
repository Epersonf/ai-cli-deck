import { describe, expect, it } from 'vitest';
import { newestFirst } from './auditOrder';

describe('newestFirst', () => {
  it('orders changes by time, newest first, without mutating the input', () => {
    const input = [{ at: '2026-12-22T01:00:00Z' }, { at: '2026-12-22T03:00:00Z' }, { at: '2026-12-22T02:00:00Z' }];
    expect(newestFirst(input).map((entry) => entry.at)).toEqual(['2026-12-22T03:00:00Z', '2026-12-22T02:00:00Z', '2026-12-22T01:00:00Z']);
    expect(input[0]?.at).toBe('2026-12-22T01:00:00Z');
  });
});
