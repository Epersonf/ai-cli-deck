import { freemem } from 'node:os';
import type { PhonePort } from '../domain/ports.js';
import { hostTemperatureC } from './HostTemperature.js';
import type { ChatOverloadSettings } from './overload/ChatOverloadSettings.js';
import { ActiveBook } from './overload/ActiveBook.js';
import type { GateWaiter } from './overload/GateWaiter.js';
import { nextLane } from './overload/nextLane.js';
import { readTemperature } from './overload/readTemperature.js';
import { isEligible } from './overload/isEligible.js';
import { HostLoad } from './overload/HostLoad.js';
import { OverloadConfig } from './overload/OverloadConfig.js';
import type { OverloadSettings } from './overload/OverloadSettings.js';
import type { ResourceAuditEntry } from './overload/ResourceAuditEntry.js';
import type { ThermalSnapshot } from './overload/ThermalSnapshot.js';
import { buildSnapshot } from './overload/buildSnapshot.js';
import type { ChatUsageSource } from './usage/ChatUsageSource.js';

export type { ChatOverloadSettings, OverloadSettings, ResourceAuditEntry, ThermalSnapshot };

/** A turn queued this long with nothing running is admitted anyway: overload may slow work, never stall it. */
const STARVATION_MS = 300_000;

/** Bounds simultaneous provider work and pauses new turns when host temperature, CPU, or memory is stressed. */
export class ThermalExecutionGate {
  private readonly book = new ActiveBook();
  private readonly config: OverloadConfig;
  private readonly load = new HostLoad();
  private usage: ChatUsageSource | null = null;
  private waiters: GateWaiter[] = [];
  private lastScheduledOrder = -1;
  private timer: NodeJS.Timeout | null = null;

  constructor(
    maxConcurrentChats = 10,
    private readonly phone: PhonePort | null = null,
    settingsPath?: string,
    private readonly memory = freemem,
    private readonly readHostTemperature: () => Promise<number | null> = hostTemperatureC,
  ) {
    this.config = new OverloadConfig(maxConcurrentChats, settingsPath);
  }

  async restore(): Promise<void> { await this.config.restore(); this.load.recheck(this.settings().temperatureLimitC); }

  /** Lets the gate see what each chat really uses; a chat over its limit waits, it is never stopped. */
  attachUsage(source: ChatUsageSource): void { this.usage = source; }

  start(): void {
    if (this.timer) return;
    void this.refresh();
    this.timer = setInterval(() => void this.refresh(), 5_000);
    this.timer.unref();
  }

  /** Reads the phone and the host sensors at the same time; the slower one no longer delays the other. */
  async refresh(): Promise<void> {
    this.observeTemperature(await readTemperature(this.phone, this.readHostTemperature));
    this.load.sampleCpu();
  }

  close(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    for (const waiter of this.waiters.splice(0)) waiter.reject(new Error('Execution gate closed'));
  }

  snapshot(): ThermalSnapshot {
    return buildSnapshot({ settings: this.settings(), load: this.load, active: this.book.total, waiting: this.waiters, freeMemoryBytes: this.memory() });
  }

  async setThreshold(value: number): Promise<ThermalSnapshot> {
    await this.setSettings({ temperatureLimitC: value }, 'deck-ui');
    return this.snapshot();
  }

  settings(): OverloadSettings { return this.config.settings(); }

  async setSettings(patch: Partial<OverloadSettings>, actor: ResourceAuditEntry['actor']): Promise<ThermalSnapshot> {
    await this.config.update(patch, actor);
    this.load.recheck(this.settings().temperatureLimitC);
    this.drain();
    return this.snapshot();
  }

  chatSettings(chatId: string): ChatOverloadSettings { return this.config.chat(chatId); }

  async setChatSettings(chatId: string, patch: Partial<ChatOverloadSettings>, actor: ResourceAuditEntry['actor']): Promise<ChatOverloadSettings> {
    const next = await this.config.updateChat(chatId, patch, actor);
    this.drain();
    return next;
  }

  audit(): ResourceAuditEntry[] { return this.config.audit(); }

  observeTemperature(value: number | null): void {
    this.load.observeTemperature(value, this.settings().temperatureLimitC);
    this.drain();
  }

  async acquire(signal?: AbortSignal, chatId?: string): Promise<() => void> {
    if (signal?.aborted) throw new Error('Execution wait cancelled');
    return new Promise((resolve, reject) => {
      const lane = chatId === undefined ? '\u0000anonymous' : `chat:${chatId}`;
      const waiter: GateWaiter = { resolve, reject, queuedAt: Date.now(), lane, laneOrder: this.book.orderOf(lane), ...(signal ? { signal } : {}), ...(chatId ? { chatId } : {}) };
      if (signal) {
        waiter.abort = () => {
          this.waiters = this.waiters.filter((item) => item !== waiter);
          this.book.prune(lane, this.waiters.some((item) => item.lane === lane));
          reject(new Error('Execution wait cancelled'));
        };
        signal.addEventListener('abort', waiter.abort, { once: true });
      }
      this.waiters.push(waiter);
      this.drain();
    });
  }

  private drain(): void {
    const state = this.snapshot();
    const starved = this.book.total === 0 && Date.now() - (this.waiters[0]?.queuedAt ?? Date.now()) >= STARVATION_MS;
    if (state.paused && !starved) return;
    const limit = starved ? 1 : state.effectiveConcurrentChats;
    while (this.waiters.length > 0 && this.book.total < limit) {
      const first = this.waiters[0];
      const next = starved && first ? { index: 0, lane: first.lane } : nextLane(this.waiters, this.book, this.settings().schedulingAlgorithm, this.lastScheduledOrder, (waiter) => this.eligible(waiter));
      if (!next) break;
      const waiter = this.waiters.splice(next.index, 1)[0];
      if (!waiter || waiter.signal?.aborted) continue;
      this.lastScheduledOrder = waiter.laneOrder;
      if (waiter.abort) waiter.signal?.removeEventListener('abort', waiter.abort);
      this.book.begin(next.lane, waiter.chatId);
      let released = false;
      waiter.resolve(() => {
        if (released) return;
        released = true;
        this.book.end(next.lane, waiter.chatId);
        this.book.prune(next.lane, this.waiters.some((item) => item.lane === next.lane));
        this.drain();
      });
    }
  }

  private eligible(waiter: GateWaiter): boolean {
    const { chatId } = waiter;
    if (!chatId) return true;
    return isEligible({ chat: this.chatSettings(chatId), activeForChat: this.book.chatActive(chatId), temperatureC: this.load.temperatureC, availableMiB: this.memory() / (1024 * 1024), reserveMiB: this.settings().memoryReserveMiB, used: this.usage?.latest(chatId) ?? null });
  }
}
