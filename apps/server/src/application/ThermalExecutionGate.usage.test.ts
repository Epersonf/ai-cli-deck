import { describe, expect, it } from 'vitest';
import { ThermalExecutionGate } from './ThermalExecutionGate.js';

const GIB = 1024 ** 3;
const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));
const usageOf = (memoryMiB: number, cpuPercent: number) => ({ latest: (chatId: string) => ({ chatId, memoryMiB, cpuPercent, processes: 1 }) });

describe('gate chat limits and granularity', () => {
  it('persists the granularity and the general RAM/CPU limits and rejects bad values', async () => {
    const gate = new ThermalExecutionGate(2, null, undefined, () => 32 * GIB);
    await gate.setSettings({ schedulingGranularity: 'command', chatMemoryLimitMiB: 1024, chatCpuLimitPercent: 60 }, 'external-ai-client');
    expect(gate.settings()).toMatchObject({ schedulingGranularity: 'command', chatMemoryLimitMiB: 1024, chatCpuLimitPercent: 60 });
    await expect(gate.setSettings({ chatCpuLimitPercent: 1 }, 'deck-ui')).rejects.toThrow('limite de CPU');
    await expect(gate.setSettings({ schedulingGranularity: 'nope' as never }, 'deck-ui')).rejects.toThrow('unidade do round-robin');
  });
  it('a chat over its RAM limit waits instead of being stopped, and runs once it falls under', async () => {
    const gate = new ThermalExecutionGate(2, null, undefined, () => 32 * GIB);
    let memory = 900;
    gate.attachUsage({ latest: (chatId) => ({ chatId, memoryMiB: memory, cpuPercent: 0, processes: 1 }) });
    await gate.setSettings({ chatMemoryLimitMiB: 512 }, 'deck-ui');
    let got = false;
    void gate.acquire(undefined, 'heavy').then(() => { got = true; });
    await flush();
    expect(got).toBe(false);
    expect(gate.snapshot().queuedChats).toBe(1);
    memory = 100;
    gate.observeTemperature(30);
    await flush();
    expect(got).toBe(true);
  });
  it('a per-chat override lowers one chat limit below the general one and cannot exceed it', async () => {
    const gate = new ThermalExecutionGate(2, null, undefined, () => 32 * GIB);
    gate.attachUsage(usageOf(300, 10));
    await gate.setSettings({ chatMemoryLimitMiB: 1024 }, 'deck-ui');
    await gate.setChatSettings('a', { memoryLimitMiB: 256 }, 'deck-ui');
    expect(gate.chatSettings('a').memoryLimitMiB).toBe(256);
    await expect(gate.setChatSettings('a', { memoryLimitMiB: 2048 }, 'deck-ui')).rejects.toThrow('não podem passar');
    let got = false;
    void gate.acquire(undefined, 'a').then(() => { got = true; });
    await flush();
    expect(got).toBe(false);
    let other = false;
    void gate.acquire(undefined, 'b').then(() => { other = true; });
    await flush();
    expect(other).toBe(true);
  });
});
