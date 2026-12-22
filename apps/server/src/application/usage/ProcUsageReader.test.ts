import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ProcUsageReader } from './ProcUsageReader.js';

async function proc(root: string, pid: number, chat: string | null, ticks: number, rssPages: number): Promise<void> {
  const dir = join(root, String(pid));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'environ'), `PATH=/bin\0${chat ? `DECK_SESSION_ID=${chat}\0` : ''}`);
  await writeFile(join(dir, 'stat'), `${pid} (node x) S 1 1 1 0 -1 0 0 0 0 0 ${ticks} 0 0 0 20 0`);
  await writeFile(join(dir, 'statm'), `100 ${rssPages} 0 0 0 0 0`);
}

describe('ProcUsageReader', () => {
  it('sums memory and CPU of every process of a chat and ignores the rest', async () => {
    const root = await mkdtemp(join(tmpdir(), 'proc-'));
    let clock = 0;
    const reader = new ProcUsageReader(root, () => clock, 2);
    await proc(root, 11, 'chat-a', 0, 25600);
    await proc(root, 12, 'chat-a', 0, 25600);
    await proc(root, 13, null, 0, 99999);
    expect(await reader.read()).toEqual([{ chatId: 'chat-a', memoryMiB: 200, cpuPercent: 0, processes: 2 }]);
    clock = 2000;
    await proc(root, 11, 'chat-a', 200, 25600);
    await proc(root, 12, 'chat-a', 0, 25600);
    const [usage] = await reader.read();
    expect(usage?.cpuPercent).toBeCloseTo(50);
    await rm(root, { recursive: true, force: true });
  });
  it('answers nothing when /proc is missing', async () => {
    expect(await new ProcUsageReader('/nonexistent-proc').read()).toEqual([]);
  });
});
