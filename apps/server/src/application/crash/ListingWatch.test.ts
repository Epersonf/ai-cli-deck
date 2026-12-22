import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ListingWatch } from './ListingWatch.js';

describe('ListingWatch', () => {
  const lines: string[] = [];
  beforeEach(() => { lines.length = 0; vi.useFakeTimers(); vi.setSystemTime(new Date('2026-12-22T16:59:00Z')); });
  afterEach(() => vi.useRealTimers());

  it('records a listing that passes the threshold: still pending, then its duration and result', () => {
    const watch = new ListingWatch((line) => lines.push(line), 3000);
    const timer = watch.start('/api/sessions/:id/tree');
    vi.advanceTimersByTime(3500);
    expect(lines).toEqual(['2026-12-22T16:59:03.000Z listing-slow /api/sessions/:id/tree pending>3000ms']);
    timer.done('status=200');
    expect(lines.at(-1)).toBe('2026-12-22T16:59:03.500Z listing-slow /api/sessions/:id/tree 3500ms status=200');
  });

  it('records a listing the client gave up on, which is how a hung Files screen ends', () => {
    const watch = new ListingWatch((line) => lines.push(line), 3000);
    const timer = watch.start('/api/files');
    vi.advanceTimersByTime(9000);
    timer.done('aborted');
    expect(lines.at(-1)).toContain('9000ms aborted');
  });

  it('does not record a fast listing, and ends only once', () => {
    const watch = new ListingWatch((line) => lines.push(line), 3000);
    const timer = watch.start('/api/sessions/:id/tree');
    vi.advanceTimersByTime(120);
    timer.done('status=200');
    timer.done('aborted');
    vi.advanceTimersByTime(10_000);
    expect(lines).toEqual([]);
  });
});
