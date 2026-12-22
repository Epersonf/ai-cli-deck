// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { ResourceMonitor } from './ResourceMonitor';

const { settings, status } = vi.hoisted(() => {
  const value = { maxConcurrentChats: 3, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95 };
  return { settings: value, status: { temperatureC: null, thresholdC: 42, activeChats: 1, queuedChats: 1, queue: [{ chatId: 'chat-a', position: 1, queuedAt: '2026-12-22T00:00:00.000Z', waitingMs: 2500 }], queueTruncated: false, maxConcurrentChats: 3, paused: false, reason: null, freeMemoryBytes: 3_000_000_000, totalMemoryBytes: 4_000_000_000, memoryUsedPercent: 25, cpuPercent: 30, settings: value } };
});

vi.mock('../../shared/api/endpoints', () => ({
  api: {
    resourcesStatus: vi.fn().mockResolvedValue(status),
    resourceAudit: vi.fn().mockResolvedValue({ entries: [] }),
    sessions: vi.fn().mockResolvedValue([{ id: 'chat-a', provider: 'codex', cwd: '/work', name: 'Build chat', archivedAt: null }]),
    chatResourceSettings: vi.fn().mockResolvedValue({ chatId: 'chat-a', chatSettings: { maxConcurrentTurns: 1, temperatureLimitC: 40, memoryBudgetMiB: 400 }, globalSettings: settings }),
    updateResourceSettings: vi.fn().mockResolvedValue(status),
    updateChatResourceSettings: vi.fn().mockResolvedValue({ chatId: 'chat-a', chatSettings: { maxConcurrentTurns: 1, temperatureLimitC: 40, memoryBudgetMiB: 400 }, globalSettings: settings }),
  },
}));

describe('overload protection settings', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('shows global host limits, offers chat-specific limits, and saves both through the API', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<ResourceMonitor />));
    await vi.waitFor(() => expect(host.textContent).toContain('Build chat'));
    expect(host.querySelector('[aria-label="Maximum concurrent chats"]')).not.toBeNull();
    expect(host.querySelector('[aria-label="Chat temperature limit"]')).not.toBeNull();
    expect(host.querySelector('[aria-label="Queued chats"]')?.textContent).toContain('chat-a');
    const buttons = [...host.querySelectorAll('button')];
    await act(async () => buttons.find((button) => button.textContent === 'Save overload limits')?.click());
    await act(async () => buttons.find((button) => button.textContent === 'Save chat limits')?.click());
    expect(api.updateResourceSettings).toHaveBeenCalledWith(settings);
    expect(api.updateChatResourceSettings).toHaveBeenCalledWith('chat-a', { maxConcurrentTurns: 1, temperatureLimitC: 40, memoryBudgetMiB: 400 });
    await act(async () => root.unmount());
  });
});
