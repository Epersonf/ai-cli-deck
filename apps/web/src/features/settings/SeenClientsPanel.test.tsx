// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { SeenClientsPanel } from './SeenClientsPanel';

vi.mock('../../shared/api/endpoints', () => ({
  api: {
    seenClients: vi.fn(async () => ({ clients: [{ name: 'Muse', via: 'token', firstSeenAt: 'x', lastSeenAt: '2026-01-01T12:00:00.000Z' }] })),
    forgetClient: vi.fn(async () => undefined),
  },
}));

describe('clients without a pairing in the settings', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('lists them by name and lets the owner remove one', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<SeenClientsPanel />));
    expect(host.querySelector('[data-testid="seen-client"]')?.textContent).toContain('Muse');
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="forget-client"]')?.click());
    expect(api.forgetClient).toHaveBeenCalledWith('Muse');
    expect(host.querySelector('[data-testid="seen-client"]')).toBeNull();
    await act(async () => root.unmount());
  });
});
