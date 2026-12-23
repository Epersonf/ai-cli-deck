import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ThermalExecutionGate } from '../ThermalExecutionGate.js';
import { OverloadConfig } from './OverloadConfig.js';

const NO_LIMITS = { temperatureLimitC: null, memoryReserveMiB: null, memoryPerChatMiB: null, cpuPausePercent: null, chatMemoryLimitMiB: null, chatCpuLimitPercent: null } as const;
const LOW_MEMORY = () => 64 * 1024 * 1024;

describe('removing overload limits', () => {
  it('accepts every limit removed, and keeps it after a restart', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'overload-'));
    const path = join(dir, 'overload.json');
    try {
      const config = new OverloadConfig(1, path);
      await config.update({ ...NO_LIMITS }, 'deck-ui');
      expect(config.settings()).toMatchObject({ ...NO_LIMITS, maxConcurrentChats: 1 });
      const reopened = new OverloadConfig(10, path);
      await reopened.restore();
      expect(reopened.settings()).toMatchObject({ ...NO_LIMITS, maxConcurrentChats: 1 });
    } finally { await rm(dir, { recursive: true, force: true }); }
  });

  it('lets each limit be removed on its own', async () => {
    for (const key of Object.keys(NO_LIMITS) as (keyof typeof NO_LIMITS)[]) {
      const config = new OverloadConfig(1);
      await config.update({ [key]: null }, 'deck-ui');
      expect(config.settings()[key]).toBeNull();
    }
  });

  it('still refuses a value outside its range', async () => {
    await expect(new OverloadConfig(1).update({ temperatureLimitC: 80 }, 'deck-ui')).rejects.toThrow('Temperature');
  });

  it('never pauses on heat, memory or CPU when those limits are gone, yet keeps one chat at a time', async () => {
    const gate = new ThermalExecutionGate(1, null, undefined, LOW_MEMORY);
    await gate.setSettings({ ...NO_LIMITS }, 'deck-ui');
    gate.observeTemperature(70);
    expect(gate.snapshot()).toMatchObject({ paused: false, thresholdC: null, effectiveConcurrentChats: 1, maxConcurrentChats: 1 });
    const first = await gate.acquire(undefined, 'a');
    let second = false;
    void gate.acquire(undefined, 'b').then(() => { second = true; });
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(second).toBe(false);
    first();
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(second).toBe(true);
  });

  it('lets a chat drop its own limits only while the general ones are gone', async () => {
    const config = new OverloadConfig(1);
    await expect(config.updateChat('c1', { temperatureLimitC: null }, 'deck-ui')).rejects.toThrow('cannot exceed');
    await config.update({ ...NO_LIMITS }, 'deck-ui');
    expect(await config.updateChat('c1', { temperatureLimitC: null, memoryBudgetMiB: null, memoryLimitMiB: null, cpuLimitPercent: null }, 'deck-ui')).toMatchObject({ temperatureLimitC: null, memoryBudgetMiB: null, memoryLimitMiB: null, cpuLimitPercent: null });
  });
});
