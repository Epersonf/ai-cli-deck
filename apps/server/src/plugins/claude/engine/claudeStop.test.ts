import { afterEach, describe, expect, it, vi } from 'vitest';
import type { QueryLike } from './claudeDriver.js';
import { stopAnswer } from './claudeStop.js';

const queryThat = (interrupt: () => Promise<unknown>): QueryLike =>
  ({ interrupt }) as unknown as QueryLike;

describe('stopAnswer', () => {
  afterEach(() => vi.useRealTimers());

  it('does not cut the run once the answer wound down', async () => {
    vi.useFakeTimers();
    const cut = vi.fn();
    const calloff = stopAnswer(queryThat(() => new Promise(() => undefined)), cut);
    calloff();
    await vi.advanceTimersByTimeAsync(10_000);
    expect(cut).not.toHaveBeenCalled();
  });

  it('cuts the run when the interrupt never settles', async () => {
    vi.useFakeTimers();
    const cut = vi.fn();
    stopAnswer(queryThat(() => new Promise(() => undefined)), cut);
    await vi.advanceTimersByTimeAsync(5_000);
    expect(cut).toHaveBeenCalledTimes(1);
  });

  it('cuts the run when the interrupt fails', async () => {
    const cut = vi.fn();
    stopAnswer(queryThat(() => Promise.reject(new Error('x'))), cut);
    await Promise.resolve();
    await Promise.resolve();
    expect(cut).toHaveBeenCalledTimes(1);
  });
});
