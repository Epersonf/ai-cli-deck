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
});
