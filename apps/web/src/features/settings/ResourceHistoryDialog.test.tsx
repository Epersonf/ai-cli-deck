// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ResourceMonitor } from './ResourceMonitor';

const { status, entries } = vi.hoisted(() => {
  const settings = { maxConcurrentChats: 3, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95, schedulingAlgorithm: 'round-robin' as const, schedulingGranularity: 'request' as const, chatMemoryLimitMiB: 2048, chatCpuLimitPercent: 100 };
  const make = (at: string, after: number) => ({ at, actor: 'deck-ui', scope: 'global', target: 'global', changed: { maxConcurrentChats: { before: 1, after } } });
  return {
    status: { temperatureC: null, thresholdC: 42, activeChats: 0, queuedChats: 0, queue: [], queueTruncated: false, queueReason: '', maxConcurrentChats: 3, effectiveConcurrentChats: 3, limitReason: null, paused: false, reason: null, freeMemoryBytes: 3e9, totalMemoryBytes: 4e9, memoryUsedPercent: 25, cpuPercent: 30, settings },
    entries: [make('2026-12-22T01:00:00.000Z', 11), make('2026-12-22T09:00:00.000Z', 99), make('2026-12-22T05:00:00.000Z', 55)],
  };
});

vi.mock('../../shared/api/endpoints', () => ({ api: {
  chatUsage: vi.fn().mockResolvedValue({ chats: [] }),
  resourcesStatus: vi.fn().mockResolvedValue(status),
  resourceAudit: vi.fn().mockResolvedValue({ entries }),
  updateResourceSettings: vi.fn(),
} }));

describe('settings change history', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('the button opens a screen listing every change newest first', async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    await act(async () => root.render(<ResourceMonitor />));
    await vi.waitFor(() => expect(host.querySelector('[data-action="view-history"]')).not.toBeNull());
    expect(host.querySelector('[data-testid="settings-history"]')).toBeNull();
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="view-history"]')?.click());
    const rows = [...host.querySelectorAll('[data-testid="settings-history"] li')].map((li) => li.textContent ?? '');
    expect(rows).toHaveLength(3);
    expect(rows[0]).toContain('99');
    expect(rows[1]).toContain('55');
    expect(rows[2]).toContain('11');
    await act(async () => root.unmount());
    host.remove();
  });
});
