import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TailscaleStatus } from './TailscaleStatus.js';

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; vi.restoreAllMocks(); });

describe('TailscaleStatus', () => {
  it('keeps the MagicDNS host through server restart and reports helper startup cause', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'deck-tailnet-host-'));
    const path = join(dir, 'host.txt');
    const status = new TailscaleStatus('http://local', 'secret', path);
    globalThis.fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({
      state: 'starting', url: null, loginUrl: null, host: 'deck.example.ts.net', cause: null,
      stage: 'https-listener-starting', elapsedMs: 1250,
    }), { status: 200, headers: { 'content-type': 'application/json' } }));
    expect(await status.read()).toMatchObject({ state: 'starting', url: 'https://deck.example.ts.net', stage: 'https-listener-starting', elapsedMs: 1250 });
    await vi.waitFor(async () => expect((await readFile(path, 'utf8')).trim()).toBe('deck.example.ts.net'));

    const restored = new TailscaleStatus('http://local', 'secret', path);
    await restored.restore();
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('helper refused connection'));
    expect(await restored.read()).toMatchObject({ state: 'unavailable', stage: 'helper-starting', cause: 'Tailscale helper unavailable: helper refused connection' });
    expect(restored.allowedHostname).toBe('deck.example.ts.net');
    await rm(dir, { recursive: true, force: true });
  });

  it('keeps the last confirmed connection visible after one slow helper status read', async () => {
    const status = new TailscaleStatus('http://local', 'secret');
    globalThis.fetch = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify({
      state: 'ready', url: 'https://deck.example.ts.net', host: 'deck.example.ts.net',
      loginUrl: null, cause: null, stage: 'connected', elapsedMs: 20,
    }), { status: 200, headers: { 'content-type': 'application/json' } })).mockRejectedValueOnce(
      new DOMException('signal timed out', 'TimeoutError'),
    );
    expect(await status.read()).toMatchObject({ state: 'ready', url: 'https://deck.example.ts.net' });
    expect(await status.read()).toMatchObject({
      state: 'ready',
      url: 'https://deck.example.ts.net',
      stage: 'status-check-delayed',
      cause: 'Tailscale status update took too long; keeping the last confirmed state and retrying.',
    });
    expect((await status.read()).cause).not.toContain('signal timed out');
  });

  it('coalesces concurrent reads of the local helper', async () => {
    const status = new TailscaleStatus('http://local', 'secret');
    let resolve!: (response: Response) => void;
    globalThis.fetch = vi.fn(() => new Promise<Response>((done) => { resolve = done; }));
    const first = status.read();
    const second = status.read();
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    resolve(new Response(JSON.stringify({ state: 'ready', url: null, host: 'deck.example.ts.net', loginUrl: null, cause: null, stage: 'connected', elapsedMs: 5 }), { status: 200, headers: { 'content-type': 'application/json' } }));
    await expect(Promise.all([first, second])).resolves.toMatchObject([{ state: 'ready' }, { state: 'ready' }]);
  });
});
