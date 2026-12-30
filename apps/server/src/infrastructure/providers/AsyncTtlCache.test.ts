import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AsyncTtlCache } from './AsyncTtlCache.js';

describe('AsyncTtlCache', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('loads a key once while the answer is fresh', async () => {
    const load = vi.fn().mockResolvedValue(true);
    const cache = new AsyncTtlCache<boolean>(1000);
    await cache.get('claude', load);
    await cache.get('claude', load);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('shares one load between callers that arrive while it runs', async () => {
    const load = vi.fn().mockResolvedValue(false);
    const cache = new AsyncTtlCache<boolean>(1000);
    await Promise.all([cache.get('codex', load), cache.get('codex', load)]);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('asks again after the time to live', async () => {
    const load = vi.fn().mockResolvedValue(true);
    const cache = new AsyncTtlCache<boolean>(1000);
    await cache.get('claude', load);
    vi.advanceTimersByTime(1001);
    await cache.get('claude', load);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('keeps keys apart and forgets everything on clear', async () => {
    const load = vi.fn().mockResolvedValue(true);
    const cache = new AsyncTtlCache<boolean>(1000);
    await cache.get('a', load);
    await cache.get('b', load);
    cache.clear();
    await cache.get('a', load);
    expect(load).toHaveBeenCalledTimes(3);
  });

  it('does not keep a failed load', async () => {
    const load = vi.fn().mockRejectedValueOnce(new Error('disk')).mockResolvedValue(true);
    const cache = new AsyncTtlCache<boolean>(1000);
    await expect(cache.get('a', load)).rejects.toThrow('disk');
    expect(await cache.get('a', load)).toBe(true);
  });
});
