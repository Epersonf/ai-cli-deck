import type { ProviderInfo } from '@deck/shared';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { useProfiles } from './profilesStore';

vi.mock('../../shared/api/endpoints', () => ({ api: { providers: vi.fn(), templates: vi.fn() } }));

const entry = (id: string): ProviderInfo => ({ id, label: id, status: 'ready' }) as ProviderInfo;

describe('useProfiles.refresh', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    useProfiles.setState({ providers: [] });
  });
  afterEach(() => vi.useRealTimers());

  it('shares one request between concurrent callers', async () => {
    vi.mocked(api.providers).mockResolvedValue([entry('claude')]);
    await Promise.all([useProfiles.getState().refresh(), useProfiles.getState().refresh()]);
    expect(api.providers).toHaveBeenCalledTimes(1);
    expect(useProfiles.getState().providers).toEqual([entry('claude')]);
  });

  it('retries a failed or empty answer instead of staying empty', async () => {
    vi.mocked(api.providers)
      .mockRejectedValueOnce(new Error('slow'))
      .mockResolvedValueOnce([])
      .mockResolvedValue([entry('claude')]);
    const done = useProfiles.getState().refresh();
    await vi.runAllTimersAsync();
    await done;
    expect(api.providers).toHaveBeenCalledTimes(3);
    expect(useProfiles.getState().providers).toEqual([entry('claude')]);
  });

  it('keeps the last good list when every attempt fails', async () => {
    useProfiles.setState({ providers: [entry('claude')] });
    vi.mocked(api.providers).mockRejectedValue(new Error('down'));
    const done = useProfiles.getState().refresh();
    const settled = done.catch(() => undefined);
    await vi.runAllTimersAsync();
    await settled;
    expect(useProfiles.getState().providers).toEqual([entry('claude')]);
  });

  it('allows a new request after the previous one finished', async () => {
    vi.mocked(api.providers).mockResolvedValue([entry('claude')]);
    await useProfiles.getState().refresh();
    await useProfiles.getState().refresh();
    expect(api.providers).toHaveBeenCalledTimes(2);
  });
});
