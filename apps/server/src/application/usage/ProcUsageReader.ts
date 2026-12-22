import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cpus } from 'node:os';
import type { ChatUsage } from './ChatUsage.js';

const PAGE_BYTES = 4096;
const TICKS_PER_SECOND = 100;
const MARKER = 'DECK_SESSION_ID=';

interface Reading { chatId: string; ticks: number; rssPages: number }

/** Reads each chat's agent processes from /proc, finding them by the DECK_SESSION_ID in their environment. */
export class ProcUsageReader {
  private readonly owners = new Map<number, string | null>();
  private previous = new Map<number, { ticks: number; at: number }>();

  constructor(private readonly root = '/proc', private readonly now: () => number = Date.now, private readonly cores = Math.max(1, cpus().length)) {}

  async read(): Promise<ChatUsage[]> {
    const at = this.now();
    const names = await readdir(this.root).catch(() => [] as string[]);
    const pids = names.filter((name) => /^\d+$/.test(name)).map(Number);
    const readings = (await Promise.all(pids.map((pid) => this.reading(pid)))).filter((item): item is Reading & { pid: number } => item !== null);
    const live = new Set(pids);
    for (const pid of [...this.owners.keys()]) if (!live.has(pid)) this.owners.delete(pid);
    const totals = new Map<string, ChatUsage>();
    const next = new Map<number, { ticks: number; at: number }>();
    for (const item of readings) {
      const last = this.previous.get(item.pid);
      const seconds = last ? (at - last.at) / 1000 : 0;
      const cpu = last && seconds > 0 ? Math.max(0, (item.ticks - last.ticks) / TICKS_PER_SECOND / seconds / this.cores * 100) : 0;
      next.set(item.pid, { ticks: item.ticks, at });
      const sum = totals.get(item.chatId) ?? { chatId: item.chatId, memoryMiB: 0, cpuPercent: 0, processes: 0 };
      sum.memoryMiB += item.rssPages * PAGE_BYTES / 1024 / 1024;
      sum.cpuPercent += cpu;
      sum.processes += 1;
      totals.set(item.chatId, sum);
    }
    this.previous = next;
    return [...totals.values()].map((usage) => ({ ...usage, cpuPercent: Math.min(100, usage.cpuPercent) }));
  }

  private async reading(pid: number): Promise<(Reading & { pid: number }) | null> {
    const chatId = await this.owner(pid);
    if (!chatId) return null;
    try {
      const [stat, statm] = await Promise.all([readFile(join(this.root, String(pid), 'stat'), 'utf8'), readFile(join(this.root, String(pid), 'statm'), 'utf8')]);
      const fields = stat.slice(stat.lastIndexOf(')') + 2).split(' ');
      return { pid, chatId, ticks: Number(fields[11]) + Number(fields[12]), rssPages: Number(statm.split(' ')[1]) };
    } catch { return null; }
  }

  private async owner(pid: number): Promise<string | null> {
    if (this.owners.has(pid)) return this.owners.get(pid) ?? null;
    const raw = await readFile(join(this.root, String(pid), 'environ'), 'utf8').catch(() => null);
    const entry = raw?.split('\0').find((line) => line.startsWith(MARKER));
    const id = entry ? entry.slice(MARKER.length) : null;
    if (raw !== null) this.owners.set(pid, id);
    return id;
  }
}
