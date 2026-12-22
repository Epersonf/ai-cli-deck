import type { ChatUsage } from './ChatUsage.js';
import type { ChatUsageSource } from './ChatUsageSource.js';

export interface UsagePoint { at: number; memoryMiB: number; cpuPercent: number }
export interface UsageReader { read(): Promise<ChatUsage[]> }

const HISTORY_POINTS = 60;

/** Samples every chat's consumption on a timer and keeps the last minutes for the charts. */
export class ChatUsageSampler implements ChatUsageSource {
  private current = new Map<string, ChatUsage>();
  private readonly points = new Map<string, UsagePoint[]>();
  private timer: NodeJS.Timeout | null = null;

  constructor(private readonly reader: UsageReader, private readonly now: () => number = Date.now) {}

  start(everyMs = 2_000): void {
    if (this.timer) return;
    void this.sample();
    this.timer = setInterval(() => void this.sample(), everyMs);
    this.timer.unref();
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  async sample(): Promise<void> {
    const usages = await this.reader.read().catch(() => [] as ChatUsage[]);
    const at = this.now();
    this.current = new Map(usages.map((usage) => [usage.chatId, usage]));
    for (const usage of usages) {
      const list = this.points.get(usage.chatId) ?? [];
      list.push({ at, memoryMiB: usage.memoryMiB, cpuPercent: usage.cpuPercent });
      if (list.length > HISTORY_POINTS) list.splice(0, list.length - HISTORY_POINTS);
      this.points.set(usage.chatId, list);
    }
  }

  latest(chatId: string): ChatUsage | null { return this.current.get(chatId) ?? null; }

  all(): Array<ChatUsage & { history: UsagePoint[] }> {
    return [...this.current.values()].map((usage) => ({ ...usage, history: [...(this.points.get(usage.chatId) ?? [])] }));
  }
}
