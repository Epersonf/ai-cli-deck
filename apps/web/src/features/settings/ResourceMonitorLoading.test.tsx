// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { ResourceMonitor } from './ResourceMonitor';
import { resourceCache } from './resourceCache';

const { status } = vi.hoisted(() => {
  const settings = { maxConcurrentChats: 3, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95, schedulingAlgorithm: 'round-robin' as const, schedulingGranularity: 'request' as const, chatMemoryLimitMiB: 2048, chatCpuLimitPercent: 100 };
  return { status: { temperatureC: 30, thresholdC: 42, activeChats: 0, queuedChats: 0, queue: [], queueTruncated: false, queueReason: '', maxConcurrentChats: 3, effectiveConcurrentChats: 3, limitReason: null, paused: false, reason: null, freeMemoryBytes: 3e9, totalMemoryBytes: 4e9, memoryUsedPercent: 25, cpuPercent: 30, settings } };
});
vi.mock('../../shared/api/endpoints', () => ({ api: { chatUsage: vi.fn().mockResolvedValue({ chats: [] }), resourcesStatus: vi.fn(), resourceAudit: vi.fn(), updateResourceSettings: vi.fn() } }));

const entry = { at: '2026-12-22T01:00:00.000Z', actor: 'deck-ui' as const, scope: 'global' as const, target: 'global', changed: { maxConcurrentChats: { before: 1, after: 3 } } };
const never = <T,>() => new Promise<T>(() => undefined);
const deferred = <T,>() => { let resolve!: (value: T) => void; const promise = new Promise<T>((r) => { resolve = r; }); return { promise, resolve }; };

async function mount() {
  const host = document.createElement('div');
  const root = createRoot(host);
  await act(async () => root.render(<ResourceMonitor />));
  return { host, root };
}

describe('overload screen loading', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    resourceCache.status = null;
    resourceCache.audit = null;
  });

  it('paints at once with a shimmer per section while nothing has arrived', async () => {
    vi.mocked(api.resourcesStatus).mockReturnValue(never());
    vi.mocked(api.resourceAudit).mockReturnValue(never());
    const { host, root } = await mount();
    expect(host.querySelector('[data-testid="shimmer-status"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="shimmer-history"]')).not.toBeNull();
    await act(async () => root.unmount());
  });

  it('shows cached data immediately without any shimmer', async () => {
    resourceCache.status = status;
    resourceCache.audit = [entry];
    vi.mocked(api.resourcesStatus).mockReturnValue(never());
    vi.mocked(api.resourceAudit).mockReturnValue(never());
    const { host, root } = await mount();
    expect(host.querySelector('[data-testid="shimmer-status"]')).toBeNull();
    expect(host.querySelector('[data-testid="shimmer-history"]')).toBeNull();
    expect(host.querySelector('[aria-label="Maximum concurrent chats"], [aria-label]')).not.toBeNull();
    await act(async () => root.unmount());
  });

  it('a fast history is shown while a slow status is still loading, and the reverse', async () => {
    const slow = deferred<typeof status>();
    vi.mocked(api.resourcesStatus).mockReturnValue(slow.promise);
    vi.mocked(api.resourceAudit).mockResolvedValue({ entries: [entry] });
    const { host, root } = await mount();
    expect(host.querySelector('[data-testid="shimmer-history"]')).toBeNull();
    expect(host.querySelector('[data-testid="shimmer-status"]')).not.toBeNull();
    await act(async () => slow.resolve(status));
    expect(host.querySelector('[data-testid="shimmer-status"]')).toBeNull();
    await act(async () => root.unmount());

    resourceCache.status = null;
    resourceCache.audit = null;
    const lateAudit = deferred<{ entries: typeof entry[] }>();
    vi.mocked(api.resourcesStatus).mockResolvedValue(status);
    vi.mocked(api.resourceAudit).mockReturnValue(lateAudit.promise as never);
    const second = await mount();
    expect(second.host.querySelector('[data-testid="shimmer-status"]')).toBeNull();
    expect(second.host.querySelector('[data-testid="shimmer-history"]')).not.toBeNull();
    await act(async () => lateAudit.resolve({ entries: [entry] }));
    expect(second.host.querySelector('[data-testid="shimmer-history"]')).toBeNull();
    await act(async () => second.root.unmount());
  });

  it('starts both requests together instead of one after the other', async () => {
    vi.mocked(api.resourcesStatus).mockReturnValue(never());
    vi.mocked(api.resourceAudit).mockReturnValue(never());
    const { root } = await mount();
    expect(api.resourcesStatus).toHaveBeenCalledTimes(1);
    expect(api.resourceAudit).toHaveBeenCalledTimes(1);
    await act(async () => root.unmount());
  });
});
