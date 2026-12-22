// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { ChatLimitsDialog } from './ChatLimitsDialog';

const { global, chat } = vi.hoisted(() => ({
  global: { maxConcurrentChats: 10, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95, schedulingAlgorithm: 'round-robin' as const, schedulingGranularity: 'request' as const, chatMemoryLimitMiB: 2048, chatCpuLimitPercent: 100 },
  chat: { maxConcurrentTurns: 1, temperatureLimitC: 40, memoryBudgetMiB: 400, memoryLimitMiB: 1024, cpuLimitPercent: 80 },
}));
vi.mock('../../shared/api/endpoints', () => ({
  api: {
    chatResourceSettings: vi.fn().mockResolvedValue({ chatId: 'c1', chatSettings: chat, globalSettings: global }),
    updateChatResourceSettings: vi.fn().mockResolvedValue({ chatId: 'c1', chatSettings: chat, globalSettings: global }),
  },
}));

describe('per-chat limits dialog', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('loads and saves one chat\'s limits, then closes', async () => {
    const host = document.createElement('div');
    const onClose = vi.fn();
    const root = createRoot(host);
    await act(async () => root.render(<ChatLimitsDialog chatId="c1" onClose={onClose} />));
    await vi.waitFor(() => expect(host.querySelector('[aria-label="Chat concurrent turns"]')).not.toBeNull());
    await act(async () => [...host.querySelectorAll('button')].find((button) => button.textContent === 'Save chat limits')?.click());
    expect(api.updateChatResourceSettings).toHaveBeenCalledWith('c1', chat);
    expect(onClose).toHaveBeenCalled();
    await act(async () => root.unmount());
  });
});
