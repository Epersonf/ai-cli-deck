// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { ChatUsageCharts } from './ChatUsageCharts';

vi.mock('../../shared/api/endpoints', () => ({ api: { chatUsage: vi.fn() } }));

describe('ChatUsageCharts', () => {
  it('shows RAM and CPU with a chart each per chat, and an empty note when nothing runs', async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    vi.mocked(api.chatUsage).mockResolvedValue({ chats: [{ chatId: 'abcdef123456', memoryMiB: 321.4, cpuPercent: 12.34, processes: 2, history: [{ at: 1, memoryMiB: 300, cpuPercent: 5 }, { at: 2, memoryMiB: 321, cpuPercent: 12 }] }] });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<ChatUsageCharts />));
    expect(host.textContent).toContain('abcdef12 · RAM 321 MiB · CPU 12.3%');
    expect(host.querySelectorAll('[data-testid="sparkline"]')).toHaveLength(2);
    await act(async () => root.unmount());
    vi.mocked(api.chatUsage).mockResolvedValue({ chats: [] });
    const second = document.createElement('div');
    const again = createRoot(second);
    await act(async () => again.render(<ChatUsageCharts />));
    expect(second.querySelector('[data-testid="chat-usage-row"]')).toBeNull();
    expect(second.textContent).toContain('No chat is using resources');
    await act(async () => again.unmount());
  });
});
