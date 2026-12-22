// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { ResourceMonitor } from './ResourceMonitor';

const { settings, status } = vi.hoisted(() => {
  const value = { maxConcurrentChats: 3, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95, schedulingAlgorithm: 'round-robin' as const, schedulingGranularity: 'request' as const, chatMemoryLimitMiB: 2048, chatCpuLimitPercent: 100 };
  return { settings: value, status: { temperatureC: null, thresholdC: 42, activeChats: 1, queuedChats: 1, queue: [{ chatId: 'chat-a', position: 1, queuedAt: '2026-12-22T00:00:00.000Z', waitingMs: 2500 }], queueTruncated: false, queueReason: 'Waiting for a concurrency slot (limit 3).', maxConcurrentChats: 3, effectiveConcurrentChats: 2, limitReason: 'Running 2 of the configured 3 at once: free memory only fits 2 chat(s).', paused: false, reason: null, freeMemoryBytes: 3_000_000_000, totalMemoryBytes: 4_000_000_000, memoryUsedPercent: 25, cpuPercent: 30, settings: value } };
});

vi.mock('../../shared/api/endpoints', () => ({
  api: {
    chatUsage: vi.fn().mockResolvedValue({ chats: [] }),
    resourcesStatus: vi.fn().mockResolvedValue(status),
    resourceAudit: vi.fn().mockResolvedValue({ entries: [] }),
    sessions: vi.fn().mockResolvedValue([{ id: 'chat-a', provider: 'codex', cwd: '/work', name: 'Build chat', archivedAt: null }]),
    chatResourceSettings: vi.fn().mockResolvedValue({ chatId: 'chat-a', chatSettings: { maxConcurrentTurns: 1, temperatureLimitC: 40, memoryBudgetMiB: 400, memoryLimitMiB: 1024, cpuLimitPercent: 80 }, globalSettings: settings }),
    updateResourceSettings: vi.fn().mockResolvedValue(status),
    updateChatResourceSettings: vi.fn().mockResolvedValue({ chatId: 'chat-a', chatSettings: { maxConcurrentTurns: 1, temperatureLimitC: 40, memoryBudgetMiB: 400, memoryLimitMiB: 1024, cpuLimitPercent: 80 }, globalSettings: settings }),
  },
}));

describe('overload protection settings', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('shows host limits, the effective limit with its reason, and never offers per-chat limits', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<ResourceMonitor />));
    await vi.waitFor(() => expect(host.textContent).toContain('configured limit: 3'));
    expect(host.textContent).toContain('running now allowed: 2');
    expect(host.querySelector('[data-testid="limit-reason"]')?.textContent).toContain('free memory only fits 2');
    expect(host.querySelector('[aria-label="Maximum concurrent chats"]')).not.toBeNull();
    expect(host.querySelector('[aria-label="Chat temperature limit"]')).toBeNull();
    expect(host.textContent).not.toContain('Per-chat limits');
    expect(host.querySelector('[aria-label="Queued chats"]')?.textContent).toContain('chat-a');
    await act(async () => [...host.querySelectorAll('button')].find((button) => button.textContent === 'Save overload limits')?.click());
    expect(api.updateResourceSettings).toHaveBeenCalledWith(settings);
    await act(async () => root.unmount());
  });
});
