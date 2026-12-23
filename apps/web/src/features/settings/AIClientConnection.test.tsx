// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { getToken } from '../../shared/api/token';
import { AIClientConnection } from './AIClientConnection';

vi.mock('../../shared/api/endpoints', () => ({ api: {
  aiClientStatus: vi.fn(), aiClientLog: vi.fn().mockResolvedValue({ command: '/opt/deck-tsnet', lines: [] }), reconnectAiClientLink: vi.fn(), enableAiClientLink: vi.fn(), disableAiClientLink: vi.fn(),
} }));
vi.mock('../../shared/api/token', () => ({ getToken: vi.fn() }));

let copied = '';

describe('AI client settings', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    copied = '';
    vi.mocked(getToken).mockReturnValue('current-deck-token');
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: vi.fn(async (text: string) => { copied = text; }) } });
    vi.mocked(api.aiClientStatus).mockResolvedValue({ enabled: true, state: 'ready', url: 'https://deck.example.ts.net', loginUrl: null });
    vi.mocked(api.enableAiClientLink).mockResolvedValue({ state: 'ready', url: 'https://deck.example.ts.net', loginUrl: null });
    vi.mocked(api.disableAiClientLink).mockResolvedValue({ state: 'disabled', url: null, loginUrl: null });
  });

  it('discovers its URL, uses generic copy, and lets callers choose a name', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    expect(host.querySelector('input')).toBeNull();
    expect(host.textContent).toContain('https://deck.example.ts.net');
    expect(host.textContent).not.toMatch(/legacy product brand/i);
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="prompt-client"]')?.click());
    expect(copied).toContain('x-deck-token');
    expect(copied).toContain('any short author name');
    expect(copied).toContain('GET /api/chats/titles');
    expect(copied).toContain('PATCH /api/chats/:id/archive');
    expect(copied).toContain('DELETE /api/chats/:id');
    expect(copied).not.toContain('x-deck-token:');
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="copy-current-token"]')?.click());
    expect(copied).toBe('current-deck-token');
    expect(host.textContent).not.toContain('current-deck-token');
    await act(async () => root.unmount());
  });

  it('keeps polling while the state stays starting until the link is ready', async () => {
    vi.useFakeTimers();
    const starting = { enabled: true, state: 'starting' as const, url: null, loginUrl: null, stage: 'helper-starting', elapsedMs: 1 };
    vi.mocked(api.aiClientStatus)
      .mockResolvedValueOnce(starting).mockResolvedValueOnce({ ...starting, elapsedMs: 2 }).mockResolvedValueOnce({ ...starting, elapsedMs: 3 })
      .mockResolvedValue({ enabled: true, state: 'ready', url: 'https://deck.example.ts.net', loginUrl: null, stage: 'connected' });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    for (let step = 0; step < 4; step += 1) await act(async () => { await vi.advanceTimersByTimeAsync(1600); });
    expect(host.querySelector('code')?.textContent).toBe('https://deck.example.ts.net');
    await act(async () => root.unmount());
    vi.useRealTimers();
  });

  it('shows connected with a copyable link and keeps log lines out of the main screen', async () => {
    vi.mocked(api.aiClientStatus).mockResolvedValue({ enabled: true, state: 'ready', url: 'https://deck.example.ts.net', loginUrl: null, stage: 'proxy-checking', elapsedMs: 4000 });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    expect(host.querySelector('[data-testid="ai-client-view"]')?.getAttribute('data-view')).toBe('connected');
    expect(host.querySelector('code')?.textContent).toBe('https://deck.example.ts.net');
    expect(host.querySelector('[data-testid="ai-client-stage"]')).toBeNull();
    expect(host.querySelector('[data-testid="ai-client-cause"]')).toBeNull();
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="copy-link"]')?.click());
    expect(copied).toBe('https://deck.example.ts.net');
    expect(host.querySelector('[data-testid="ai-client-log"]')).toBeNull();
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="view-log"]')?.click());
    expect(host.querySelector('[data-testid="ai-client-log"]')?.textContent).toContain('ready');
    await act(async () => root.unmount());
  });

  it('enables and disables the private connection without creating another token', async () => {
    vi.mocked(api.aiClientStatus).mockResolvedValue({ enabled: false, state: 'disabled', url: null, loginUrl: null });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="enable-link"]')?.click());
    expect(api.enableAiClientLink).toHaveBeenCalledOnce();
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="disable-link"]')?.click());
    expect(api.disableAiClientLink).toHaveBeenCalledOnce();
    await act(async () => root.unmount());
  });

  it('tells the person to turn on HTTPS in Tailscale instead of a bare error', async () => {
    vi.mocked(api.aiClientStatus).mockResolvedValue({ enabled: true, state: 'https-required', url: null, loginUrl: null });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    expect(host.textContent).toContain('Enable HTTPS');
    expect(host.textContent).toContain('login.tailscale.com/admin/dns');
    await act(async () => root.unmount());
  });

  it('keeps a delayed status check readable without exposing the raw timeout message', async () => {
    vi.mocked(api.aiClientStatus).mockResolvedValue({
      enabled: true, state: 'ready', url: 'https://deck.example.ts.net', loginUrl: null,
      stage: 'status-check-delayed', elapsedMs: 9000, cause: 'signal timed out',
    });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    expect(host.querySelector('[data-testid="ai-client-view"]')?.getAttribute('data-view')).toBe('connected');
    expect(host.textContent).toContain('https://deck.example.ts.net');
    expect(host.textContent).not.toContain('last confirmed connection and retrying');
    expect(host.textContent).not.toContain('signal timed out');
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="view-log"]')?.click());
    expect(host.querySelector('[data-testid="ai-client-log"]')?.textContent).toContain('status check delayed');
    await act(async () => root.unmount());
  });

  it('does not claim Tailscale is unavailable when the first status read fails, and recovers', async () => {
    vi.useFakeTimers();
    vi.mocked(api.aiClientStatus)
      .mockRejectedValueOnce(new Error('signal timed out'))
      .mockResolvedValue({ enabled: true, state: 'ready', url: 'https://deck.example.ts.net', loginUrl: null, stage: 'connected' });
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    expect(host.textContent).not.toContain('unavailable');
    await act(async () => { await vi.advanceTimersByTimeAsync(1600); });
    expect(host.querySelector('code')?.textContent).toBe('https://deck.example.ts.net');
    await act(async () => root.unmount());
    vi.useRealTimers();
  });

  it('keeps the confirmed link and never shows Failed when a later status read throws', async () => {
    vi.useFakeTimers();
    vi.mocked(api.aiClientStatus)
      .mockResolvedValueOnce({ enabled: true, state: 'ready', url: 'https://deck.example.ts.net', loginUrl: null, stage: 'proxy-checking' })
      .mockRejectedValue(new Error('signal timed out'));
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    await act(async () => { await vi.advanceTimersByTimeAsync(3200); });
    expect(host.textContent).toContain('https://deck.example.ts.net');
    expect(host.textContent).not.toContain('Failed');
    expect(host.textContent).not.toContain('signal timed out');
    await act(async () => root.unmount());
    vi.useRealTimers();
  });

  it('reconnect locks the button while pending and restores the real state after a failure', async () => {
    vi.mocked(api.aiClientStatus).mockResolvedValue({ enabled: true, state: 'not-connected', url: null, loginUrl: null });
    let fail!: () => void;
    vi.mocked(api.reconnectAiClientLink).mockImplementation(() => new Promise((_, reject) => { fail = () => reject(new Error('503')); }));
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<AIClientConnection />));
    const button = () => host.querySelector<HTMLButtonElement>('[data-action="reconnect-link"]');
    await act(async () => button()?.click());
    expect(button()).toBeNull();
    expect(api.reconnectAiClientLink).toHaveBeenCalledTimes(1);
    await act(async () => fail());
    expect(vi.mocked(api.aiClientStatus).mock.calls.length).toBeGreaterThan(1);
    expect(button()?.disabled).toBe(false);
    expect(host.querySelector('.hint.error')).not.toBeNull();
    await act(async () => root.unmount());
  });
});
