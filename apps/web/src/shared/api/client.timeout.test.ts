// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { request, REQUEST_TIMEOUT_MS } from './client';

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

/** A fetch that never answers on its own and rejects when its signal aborts. */
const hanging = (): typeof fetch => (_url, init) => new Promise((_resolve, reject) => {
  init?.signal?.addEventListener('abort', () => reject(init.signal?.reason));
});

describe('request timeout', () => {
  it('gives up on a call the server never answers, so the screen can show the failure', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', vi.fn(hanging()));
    const outcome = request(z.void(), 'PATCH', '/api/sessions/x/archive', { archived: true }).then(() => 'ok', (e: unknown) => String(e));
    await vi.advanceTimersByTimeAsync(REQUEST_TIMEOUT_MS + 1);
    expect(await outcome).toMatch(/Timeout/i);
  });

  it('keeps the caller signal when one is given', async () => {
    const controller = new AbortController();
    const spy = vi.fn(hanging());
    vi.stubGlobal('fetch', spy);
    const outcome = request(z.void(), 'GET', '/api/x', undefined, { signal: controller.signal }).catch((e: unknown) => String(e));
    controller.abort(new Error('caller gave up'));
    expect(await outcome).toContain('caller gave up');
    expect((spy.mock.calls[0]?.[1] as RequestInit).signal).toBe(controller.signal);
  });
});
