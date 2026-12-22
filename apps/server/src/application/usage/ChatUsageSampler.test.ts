import { describe, expect, it } from 'vitest';
import { ChatUsageSampler } from './ChatUsageSampler.js';

describe('ChatUsageSampler', () => {
  it('keeps the latest reading and a bounded history per chat', async () => {
    let n = 0;
    const sampler = new ChatUsageSampler({ read: async () => [{ chatId: 'a', memoryMiB: 100 + n, cpuPercent: n, processes: 1 }] }, () => n++);
    for (let i = 0; i < 70; i++) await sampler.sample();
    expect(sampler.latest('a')?.memoryMiB).toBe(100 + 69);
    expect(sampler.all()[0]?.history).toHaveLength(60);
    expect(sampler.latest('missing')).toBeNull();
  });
  it('treats a failing reader as no usage, never as a crash', async () => {
    const sampler = new ChatUsageSampler({ read: async () => { throw new Error('boom'); } });
    await expect(sampler.sample()).resolves.toBeUndefined();
    expect(sampler.all()).toEqual([]);
  });
});
