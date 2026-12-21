import { afterEach, describe, expect, it, vi } from 'vitest';
import { TailscaleStatus } from './TailscaleStatus.js';

afterEach(() => vi.unstubAllGlobals());

describe('TailscaleStatus', () => {
  it('allows only the returned MagicDNS hostname and updates it on enable or disable', async () => {
    const fetcher = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ state: 'disabled', url: null, loginUrl: null }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ state: 'ready', url: 'https://deck.private.ts.net', loginUrl: null }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ state: 'ready', url: 'https://evil.example.com', loginUrl: null }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ state: 'disabled', url: null, loginUrl: null }) });
    vi.stubGlobal('fetch', fetcher);
    const tailnet = new TailscaleStatus();
    expect((await tailnet.read()).state).toBe('disabled');
    expect(tailnet.allowedHostname).toBeNull();
    expect((await tailnet.enable()).url).toBe('https://deck.private.ts.net');
    expect(tailnet.allowedHostname).toBe('deck.private.ts.net');
    expect((await tailnet.enable()).url).toBeNull();
    expect(tailnet.allowedHostname).toBeNull();
    expect((await tailnet.disable()).state).toBe('disabled');
  });
});
