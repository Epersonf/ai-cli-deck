// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { routineApi } from '../../shared/api/routineApi';
import { RoutinesHost } from './RoutinesHost';
import { useRoutines } from './routinesStore';

vi.mock('../../shared/api/routineApi', () => ({ routineApi: { list: vi.fn(), remove: vi.fn(), runNow: vi.fn(), timeZone: vi.fn() } }));
vi.mock('../../shared/ui/usePolling', () => ({ usePolling: vi.fn() }));

const row = { id: 'r1', chatId: 'chat-a', chatName: 'Daily chat', cron: '0 9 * * *', timeZone: 'Europe/Lisbon', title: 'Morning check', message: 'Check build', createdAt: '2026-12-29T00:00:00.000Z', lastRun: { at: '2026-12-29T09:00:00.000Z', outcome: 'sent' as const }, nextRun: '2026-12-30T09:00:00.000Z' };

describe('routines screen', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    useRoutines.setState({ open: true, items: [row] });
    vi.mocked(routineApi.list).mockResolvedValue({ routines: [row] });
    vi.mocked(routineApi.remove).mockResolvedValue(undefined);
    vi.mocked(routineApi.runNow).mockResolvedValue({ id: 'r1', outcome: 'sent' });
  });

  it('shows schedule details and runs a routine now', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<RoutinesHost />));
    expect(host.textContent).toContain('Morning check');
    expect(host.textContent).toContain('0 9 * * *');
    expect(host.textContent).toContain('Europe/Lisbon');
    expect(host.textContent).toContain('Check build');
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="run-routine"]')?.click());
    expect(routineApi.runNow).toHaveBeenCalledWith('r1');
    await act(async () => root.unmount());
  });
});
