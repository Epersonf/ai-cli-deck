import { describe, expect, it, vi } from 'vitest';
import { loadProviders } from './loadProviders';

describe('loadProviders', () => {
  it('retries empty and failed responses until providers appear', async () => {
    const fetch = vi.fn().mockResolvedValueOnce([]).mockRejectedValueOnce(new Error('waking'))
      .mockResolvedValue([{ id: 'claude' }]);
    const wait = vi.fn().mockResolvedValue(undefined);
    await expect(loadProviders(fetch, wait, 4)).resolves.toEqual([{ id: 'claude' }]);
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(wait).toHaveBeenCalledTimes(2);
  });

  it('stops after its retry limit when no providers are available', async () => {
    const fetch = vi.fn().mockResolvedValue([]);
    const wait = vi.fn().mockResolvedValue(undefined);
    await expect(loadProviders(fetch, wait, 3)).resolves.toEqual([]);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it('backs off longer while the local Deck wakes from a long idle period', async () => {
    const fetch = vi.fn().mockResolvedValue([]);
    const wait = vi.fn().mockResolvedValue(undefined);
    await loadProviders(fetch, wait, 7);
    expect(wait.mock.calls.map(([milliseconds]) => milliseconds)).toEqual([
      500, 1_000, 2_000, 4_000, 5_000, 5_000,
    ]);
  });
});
