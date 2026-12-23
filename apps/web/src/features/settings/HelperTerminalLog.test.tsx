// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { HelperTerminalLog } from './HelperTerminalLog';

vi.mock('../../shared/api/endpoints', () => ({ api: { aiClientLog: vi.fn() } }));

describe('HelperTerminalLog', () => {
  it('shows the helper command and its terminal lines', async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    vi.mocked(api.aiClientLog).mockResolvedValue({ command: '/opt/deck-tsnet', lines: ['fatal: boom'] });
    const host = document.createElement('div');
    await act(async () => createRoot(host).render(<HelperTerminalLog />));
    expect(host.textContent).toContain('$ /opt/deck-tsnet');
    expect(host.textContent).toContain('fatal: boom');
  });

  it('shows the failure when the log cannot be read', async () => {
    vi.mocked(api.aiClientLog).mockRejectedValue(new Error('offline'));
    const host = document.createElement('div');
    await act(async () => createRoot(host).render(<HelperTerminalLog />));
    expect(host.textContent).toContain('offline');
  });
});
