import { describe, expect, it, vi } from 'vitest';
import { AutoCompactTrigger } from './AutoCompactTrigger.js';

const turn = (kind: 'antigravity' | 'claude', used: number) => ({
  kind,
  limit: 300_000,
  used,
  compact: vi.fn(() => Promise.resolve()),
  failed: vi.fn(),
});

describe('AutoCompactTrigger', () => {
  it('compacts once past the limit and lets the compaction turn end', () => {
    const trigger = new AutoCompactTrigger();
    const full = turn('antigravity', 310_000);
    expect(trigger.idle(full)).toBe(true);
    expect(trigger.idle(full)).toBe(false);
    expect(full.compact).toHaveBeenCalledTimes(1);
  });

  it('leaves alone short chats and agents that manage their own limit', () => {
    const trigger = new AutoCompactTrigger();
    expect(trigger.idle(turn('antigravity', 200_000))).toBe(false);
    expect(trigger.idle(turn('claude', 400_000))).toBe(false);
  });
});
