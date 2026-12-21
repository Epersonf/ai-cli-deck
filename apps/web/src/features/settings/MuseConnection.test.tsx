// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { MuseConnection } from './MuseConnection';

vi.mock('../../shared/api/endpoints', () => ({ api: {
  museStatus: vi.fn(), museRotateToken: vi.fn(), museRevokeToken: vi.fn(),
} }));

let copied = '';

describe('Muse connection settings', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    copied = '';
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: vi.fn(async (text: string) => { copied = text; }) } });
    vi.mocked(api.museStatus).mockResolvedValue({ enabled: false });
    vi.mocked(api.museRotateToken).mockResolvedValue({ token: 'private-token-once' });
    vi.mocked(api.museRevokeToken).mockResolvedValue({ revoked: true });
  });

  it('issues the token once and copies the setup prompt without embedding the token', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<MuseConnection />));
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="rotate"]')?.click());
    expect(host.textContent).toContain('private-token-once');
    await act(async () => {
      const input = host.querySelector<HTMLInputElement>('input');
      if (input) { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'https://deck.example.ts.net'); input.dispatchEvent(new Event('input', { bubbles: true })); }
    });
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="prompt-client"]')?.click());
    expect(copied).toContain('/api/chats');
    expect(copied).toContain('x-deck-token');
    expect(copied).toContain('Authorization: Bearer');
    expect(copied).toContain('any short author name');
    expect(copied).not.toContain('private-token-once');
    await act(async () => root.unmount());
  });

  it('revokes access through the deck token route', async () => {
    vi.mocked(api.museStatus).mockResolvedValue({ enabled: true });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<MuseConnection />));
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="revoke"]')?.click());
    expect(api.museRevokeToken).toHaveBeenCalledOnce();
    await act(async () => root.unmount());
  });
});
