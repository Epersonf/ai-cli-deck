import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { cpus, freemem, totalmem } from 'node:os';
import type { PhonePort } from '../domain/ports.js';
import { hostTemperatureC } from './HostTemperature.js';
import { DEFAULT_SCHEDULING_ALGORITHM, SCHEDULING_ALGORITHMS, orderCandidates, type SchedulingAlgorithm } from './SchedulingAlgorithm.js';

export interface ThermalSnapshot {
  temperatureC: number | null;
  thresholdC: number;
  activeChats: number;
  queuedChats: number;
  queue: Array<{ chatId: string | null; position: number; queuedAt: string; waitingMs: number }>;
  queueTruncated: boolean;
  queueReason: string | null;
  /** The limit the person configured; never lowered automatically. */
  maxConcurrentChats: number;
  /** What can run now: the configured limit, or less while memory/heat/CPU hold it back (see limitReason). */
  effectiveConcurrentChats: number;
  limitReason: string | null;
  paused: boolean;
  reason: string | null;
  freeMemoryBytes: number;
  totalMemoryBytes: number;
  memoryUsedPercent: number;
  cpuPercent: number | null;
  settings: OverloadSettings;
}

export interface OverloadSettings {
  maxConcurrentChats: number;
  temperatureLimitC: number;
  memoryReserveMiB: number;
  memoryPerChatMiB: number;
  cpuPausePercent: number;
  schedulingAlgorithm: SchedulingAlgorithm;
}

export interface ChatOverloadSettings {
  maxConcurrentTurns: number;
  temperatureLimitC: number;
  memoryBudgetMiB: number;
}

export interface ResourceAuditEntry {
  at: string;
  actor: 'deck-ui' | 'external-ai-client';
  scope: 'global' | 'chat';
  target: string;
  changed: Record<string, { before: unknown; after: unknown }>;
}

const MAX_CONCURRENT_CHATS = 32;
const MAX_QUEUE_PREVIEW = 200;
/** A turn queued this long with nothing running is admitted anyway: overload may slow work, never stall it. */
const STARVATION_MS = 300_000;
const MIN_TEMPERATURE_C = 35;
const MAX_TEMPERATURE_C = 50;
const MIN_MEMORY_RESERVE_MIB = 512;
const MAX_MEMORY_RESERVE_MIB = 8192;
const MIN_MEMORY_PER_CHAT_MIB = 128;
const MAX_MEMORY_PER_CHAT_MIB = 2048;

interface Waiter { resolve(release: () => void): void; reject(error: Error): void; signal?: AbortSignal; abort?: () => void; chatId?: string; queuedAt: number; lane: string; laneOrder: number }

/** Bounds simultaneous provider work and pauses new turns when host temperature, CPU, or memory is stressed. */
export class ThermalExecutionGate {
  private active = 0;
  private readonly activeByChat = new Map<string, number>();
  private temperatureC: number | null = null;
  private maxConcurrentSetting: number;
  private thermalPaused = false;
  private thresholdC = 42;
  private memoryReserveMiB = 900;
  private memoryPerChatMiB = 600;
  private cpuPausePercent = 95;
  private algorithm: SchedulingAlgorithm = DEFAULT_SCHEDULING_ALGORITHM;
  private readonly perChat = new Map<string, Partial<ChatOverloadSettings>>();
  private changes: ResourceAuditEntry[] = [];
  private waiters: Waiter[] = [];
  private readonly laneOrders = new Map<string, number>();
  private readonly activeByLane = new Map<string, number>();
  private nextLaneOrder = 0;
  private lastScheduledOrder = -1;
  private timer: NodeJS.Timeout | null = null;
  private cpuSample: { total: number; idle: number; at: number } | null = null;
  private cpuPercent: number | null = null;
  private writeTail: Promise<void> = Promise.resolve();

  constructor(
    maxConcurrentChats = 10,
    private readonly phone: PhonePort | null = null,
    private readonly settingsPath?: string,
    private readonly memory = freemem,
    private readonly readHostTemperature: () => Promise<number | null> = hostTemperatureC,
  ) {
    this.maxConcurrentSetting = Number.isFinite(maxConcurrentChats) ? Math.max(1, Math.min(MAX_CONCURRENT_CHATS, Math.floor(maxConcurrentChats))) : 10;
  }

  async restore(): Promise<void> {
    if (!this.settingsPath) return;
    try {
      const value = JSON.parse(await readFile(this.settingsPath, 'utf8')) as {
        thresholdC?: unknown;
        settings?: Partial<OverloadSettings>;
        chatSettings?: Record<string, Partial<ChatOverloadSettings>>;
        audit?: ResourceAuditEntry[];
      };
      const settings = value.settings ?? {};
      const temperatureLimitC = settings.temperatureLimitC ?? value.thresholdC;
      if (typeof temperatureLimitC === 'number' && temperatureLimitC >= MIN_TEMPERATURE_C && temperatureLimitC <= MAX_TEMPERATURE_C) this.thresholdC = temperatureLimitC;
      if (typeof settings.maxConcurrentChats === 'number' && settings.maxConcurrentChats >= 1 && settings.maxConcurrentChats <= MAX_CONCURRENT_CHATS) this.maxConcurrentSetting = Math.floor(settings.maxConcurrentChats);
      if (typeof settings.memoryReserveMiB === 'number' && settings.memoryReserveMiB >= MIN_MEMORY_RESERVE_MIB && settings.memoryReserveMiB <= MAX_MEMORY_RESERVE_MIB) this.memoryReserveMiB = Math.floor(settings.memoryReserveMiB);
      if (typeof settings.memoryPerChatMiB === 'number' && settings.memoryPerChatMiB >= MIN_MEMORY_PER_CHAT_MIB && settings.memoryPerChatMiB <= MAX_MEMORY_PER_CHAT_MIB) this.memoryPerChatMiB = Math.floor(settings.memoryPerChatMiB);
      if (typeof settings.cpuPausePercent === 'number' && settings.cpuPausePercent >= 50 && settings.cpuPausePercent <= 95) this.cpuPausePercent = Math.floor(settings.cpuPausePercent);
      if (SCHEDULING_ALGORITHMS.includes(settings.schedulingAlgorithm as SchedulingAlgorithm)) this.algorithm = settings.schedulingAlgorithm as SchedulingAlgorithm;
      for (const [id, chat] of Object.entries(value.chatSettings ?? {})) {
        try { this.perChat.set(id, this.validateChatPatch(chat)); } catch { /* Ignore corrupt or stale chat values safely. */ }
      }
      this.changes = Array.isArray(value.audit) ? value.audit.filter((item) => item && typeof item.at === 'string' && (item.actor === 'deck-ui' || item.actor === 'external-ai-client')).slice(-500) : [];
      this.normalizeChatSettings();
    } catch { /* First run uses the safe default. */ }
  }

  start(): void {
    if (this.timer) return;
    void this.refresh();
    this.timer = setInterval(() => void this.refresh(), 5_000);
    this.timer.unref();
  }

  /** Reads the phone and the host sensors at the same time; the slower one no longer delays the other. */
  async refresh(): Promise<void> {
    const [phoneReading, hostReading] = await Promise.all([
      this.phone ? this.phone.request('GET', '/battery').then((value) => (value as { temperatureC?: unknown }).temperatureC, () => undefined) : Promise.resolve(undefined),
      this.readHostTemperature().catch(() => null),
    ]);
    this.observeTemperature(typeof phoneReading === 'number' ? phoneReading : hostReading);
    this.sampleCpu();
  }

  close(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    for (const waiter of this.waiters.splice(0)) waiter.reject(new Error('Execution gate closed'));
  }

  snapshot(): ThermalSnapshot {
    const freeMemoryBytes = this.memory();
    const totalMemoryBytes = totalmem();
    const memorySlots = Math.floor(Math.max(0, freeMemoryBytes - this.memoryReserveMiB * 1024 * 1024) / (this.memoryPerChatMiB * 1024 * 1024));
    const memoryPaused = memorySlots === 0;
    const hot = this.thermalPaused;
    const cpuPaused = this.cpuPercent !== null && this.cpuPercent >= this.cpuPausePercent;
    const maxSlots = Math.min(this.maxConcurrentSetting, memorySlots, hot || cpuPaused ? 0 : this.maxConcurrentSetting);
    const limitReason = maxSlots < this.maxConcurrentSetting
      ? `Running ${maxSlots} of the configured ${this.maxConcurrentSetting} at once: ${hot ? 'device temperature is at its limit' : cpuPaused ? 'CPU is saturated' : `free memory only fits ${memorySlots} chat(s) (reserve ${this.memoryReserveMiB} MiB, ${this.memoryPerChatMiB} MiB each)`}.`
      : null;
    const paused = hot || memoryPaused || cpuPaused;
    const pauseReason = hot ? 'Device temperature reached its limit; new turns are queued.' : memoryPaused ? 'Available memory is below the per-chat budget; new turns are queued.' : cpuPaused ? 'System CPU is saturated; new turns are queued.' : null;
    const queueReason = this.waiters.length > 0
      ? pauseReason ?? `Waiting for a concurrency slot (limit ${this.maxConcurrentSetting}).`
      : null;
    return {
      temperatureC: this.temperatureC,
      thresholdC: this.thresholdC,
      activeChats: this.active,
      queuedChats: this.waiters.length,
      queue: this.waiters.slice(0, MAX_QUEUE_PREVIEW).map((waiter, index) => ({
        chatId: waiter.chatId ?? null,
        position: index + 1,
        queuedAt: new Date(waiter.queuedAt).toISOString(),
        waitingMs: Math.max(0, Date.now() - waiter.queuedAt),
      })),
      queueTruncated: this.waiters.length > MAX_QUEUE_PREVIEW,
      queueReason,
      maxConcurrentChats: this.maxConcurrentSetting,
      effectiveConcurrentChats: maxSlots,
      limitReason,
      paused,
      reason: pauseReason,
      freeMemoryBytes,
      totalMemoryBytes,
      memoryUsedPercent: totalMemoryBytes > 0 ? Math.max(0, Math.min(100, (1 - freeMemoryBytes / totalMemoryBytes) * 100)) : 0,
      cpuPercent: this.cpuPercent,
      settings: this.settings(),
    };
  }

  async setThreshold(value: number): Promise<ThermalSnapshot> {
    await this.setSettings({ temperatureLimitC: value }, 'deck-ui');
    return this.snapshot();
  }

  settings(): OverloadSettings {
    return { maxConcurrentChats: this.maxConcurrentSetting, temperatureLimitC: this.thresholdC, memoryReserveMiB: this.memoryReserveMiB, memoryPerChatMiB: this.memoryPerChatMiB, cpuPausePercent: this.cpuPausePercent, schedulingAlgorithm: this.algorithm };
  }

  async setSettings(patch: Partial<OverloadSettings>, actor: ResourceAuditEntry['actor']): Promise<ThermalSnapshot> {
    const next = { ...this.settings(), ...patch };
    this.validateSettings(next);
    const before = this.settings();
    this.maxConcurrentSetting = next.maxConcurrentChats;
    this.thresholdC = Math.round(next.temperatureLimitC * 10) / 10;
    this.memoryReserveMiB = next.memoryReserveMiB;
    this.memoryPerChatMiB = next.memoryPerChatMiB;
    this.cpuPausePercent = next.cpuPausePercent;
    this.algorithm = next.schedulingAlgorithm;
    this.updateThermalPause();
    this.normalizeChatSettings(actor);
    this.recordChange(actor, 'global', 'global', before, this.settings());
    await this.persist();
    this.drain();
    return this.snapshot();
  }

  chatSettings(chatId: string): ChatOverloadSettings {
    const value = this.perChat.get(chatId) ?? {};
    return {
      maxConcurrentTurns: value.maxConcurrentTurns ?? 1,
      temperatureLimitC: value.temperatureLimitC ?? this.thresholdC,
      memoryBudgetMiB: value.memoryBudgetMiB ?? this.memoryPerChatMiB,
    };
  }

  async setChatSettings(chatId: string, patch: Partial<ChatOverloadSettings>, actor: ResourceAuditEntry['actor']): Promise<ChatOverloadSettings> {
    if (!/^[A-Za-z0-9._-]{1,128}$/.test(chatId)) throw new Error('Invalid chat id');
    const before = this.chatSettings(chatId);
    const next = { ...before, ...this.validateChatPatch(patch) };
    if (next.maxConcurrentTurns > this.maxConcurrentSetting || next.temperatureLimitC > this.thresholdC || next.memoryBudgetMiB > this.memoryPerChatMiB) throw new Error('Chat limits cannot exceed the global limit');
    this.perChat.set(chatId, next);
    this.recordChange(actor, 'chat', chatId, before, next);
    await this.persist();
    this.drain();
    return next;
  }

  audit(): ResourceAuditEntry[] { return this.changes.map((entry) => structuredClone(entry)); }

  private validateSettings(value: OverloadSettings): void {
    const integerIn = (item: number, low: number, high: number) => Number.isInteger(item) && item >= low && item <= high;
    if (!integerIn(value.maxConcurrentChats, 1, MAX_CONCURRENT_CHATS)) throw new Error(`Maximum simultaneous chats must be between 1 and ${MAX_CONCURRENT_CHATS}`);
    if (!Number.isFinite(value.temperatureLimitC) || value.temperatureLimitC < MIN_TEMPERATURE_C || value.temperatureLimitC > MAX_TEMPERATURE_C) throw new Error(`Temperature limit must be between ${MIN_TEMPERATURE_C} and ${MAX_TEMPERATURE_C} °C`);
    if (!integerIn(value.memoryReserveMiB, MIN_MEMORY_RESERVE_MIB, MAX_MEMORY_RESERVE_MIB)) throw new Error(`Memory reserve must be between ${MIN_MEMORY_RESERVE_MIB} and ${MAX_MEMORY_RESERVE_MIB} MiB`);
    if (!integerIn(value.memoryPerChatMiB, MIN_MEMORY_PER_CHAT_MIB, MAX_MEMORY_PER_CHAT_MIB)) throw new Error(`Per-chat memory budget must be between ${MIN_MEMORY_PER_CHAT_MIB} and ${MAX_MEMORY_PER_CHAT_MIB} MiB`);
    if (!SCHEDULING_ALGORITHMS.includes(value.schedulingAlgorithm)) throw new Error(`Scheduling algorithm must be one of ${SCHEDULING_ALGORITHMS.join(', ')}`);
    if (!integerIn(value.cpuPausePercent, 50, 95)) throw new Error('CPU pause limit must be between 50 and 95 percent');
  }

  private validateChatPatch(value: Partial<ChatOverloadSettings>): Partial<ChatOverloadSettings> {
    const result: Partial<ChatOverloadSettings> = {};
    if (value.maxConcurrentTurns !== undefined) {
      if (!Number.isInteger(value.maxConcurrentTurns) || value.maxConcurrentTurns < 1 || value.maxConcurrentTurns > MAX_CONCURRENT_CHATS) throw new Error(`Chat simultaneous turn limit must be between 1 and ${MAX_CONCURRENT_CHATS}`);
      result.maxConcurrentTurns = value.maxConcurrentTurns;
    }
    if (value.temperatureLimitC !== undefined) {
      if (!Number.isFinite(value.temperatureLimitC) || value.temperatureLimitC < MIN_TEMPERATURE_C || value.temperatureLimitC > MAX_TEMPERATURE_C) throw new Error(`Chat temperature limit must be between ${MIN_TEMPERATURE_C} and ${MAX_TEMPERATURE_C} °C`);
      result.temperatureLimitC = Math.round(value.temperatureLimitC * 10) / 10;
    }
    if (value.memoryBudgetMiB !== undefined) {
      if (!Number.isInteger(value.memoryBudgetMiB) || value.memoryBudgetMiB < MIN_MEMORY_PER_CHAT_MIB || value.memoryBudgetMiB > MAX_MEMORY_PER_CHAT_MIB) throw new Error(`Chat memory budget must be between ${MIN_MEMORY_PER_CHAT_MIB} and ${MAX_MEMORY_PER_CHAT_MIB} MiB`);
      result.memoryBudgetMiB = value.memoryBudgetMiB;
    }
    return result;
  }

  private normalizeChatSettings(actor?: ResourceAuditEntry['actor']): void {
    for (const [chatId, value] of this.perChat) {
      const before = this.chatSettings(chatId);
      const next = {
        maxConcurrentTurns: Math.min(value.maxConcurrentTurns ?? 1, this.maxConcurrentSetting),
        temperatureLimitC: Math.min(value.temperatureLimitC ?? this.thresholdC, this.thresholdC),
        memoryBudgetMiB: Math.min(value.memoryBudgetMiB ?? this.memoryPerChatMiB, this.memoryPerChatMiB),
      };
      if (JSON.stringify(before) !== JSON.stringify(next)) {
        this.perChat.set(chatId, next);
        if (actor) this.recordChange(actor, 'chat', chatId, before, next);
      }
    }
  }

  private recordChange(actor: ResourceAuditEntry['actor'], scope: ResourceAuditEntry['scope'], target: string, before: object, after: object): void {
    const oldValues = before as Record<string, unknown>;
    const newValues = after as Record<string, unknown>;
    const changed = Object.fromEntries(Object.keys(newValues).filter((key) => oldValues[key] !== newValues[key]).map((key) => [key, { before: oldValues[key], after: newValues[key] }]));
    if (Object.keys(changed).length === 0) return;
    this.changes.push({ at: new Date().toISOString(), actor, scope, target, changed });
    if (this.changes.length > 500) this.changes.splice(0, this.changes.length - 500);
  }

  private async persist(): Promise<void> {
    if (!this.settingsPath) return;
    const snapshot = JSON.stringify({ version: 1, settings: this.settings(), chatSettings: Object.fromEntries(this.perChat), audit: this.changes });
    this.writeTail = this.writeTail.catch(() => undefined).then(async () => {
      await mkdir(dirname(this.settingsPath!), { recursive: true });
      const temporary = `${this.settingsPath}.${randomUUID()}.tmp`;
      await writeFile(temporary, `${snapshot}\n`, { mode: 0o600 });
      await rename(temporary, this.settingsPath!);
    });
    await this.writeTail;
  }

  observeTemperature(value: number | null): void {
    this.temperatureC = value !== null && Number.isFinite(value) && value > 0 && value < 100 ? value : null;
    this.updateThermalPause();
    this.drain();
  }

  private updateThermalPause(): void {
    if (this.temperatureC === null) { this.thermalPaused = false; return; }
    if (!this.thermalPaused && this.temperatureC >= this.thresholdC) this.thermalPaused = true;
    else if (this.thermalPaused && this.temperatureC <= this.thresholdC - 1) this.thermalPaused = false;
  }

  private sampleCpu(): void {
    const all = cpus();
    if (all.length === 0) return;
    const current = {
      total: all.reduce((sum, cpu) => sum + Object.values(cpu.times).reduce((a, value) => a + value, 0), 0),
      idle: all.reduce((sum, cpu) => sum + cpu.times.idle, 0),
      at: Date.now(),
    };
    const previous = this.cpuSample;
    this.cpuSample = current;
    if (!previous || current.at - previous.at < 1000) return;
    const total = current.total - previous.total;
    const idle = current.idle - previous.idle;
    if (total > 0) this.cpuPercent = Math.max(0, Math.min(100, (1 - idle / total) * 100));
  }

  async acquire(signal?: AbortSignal, chatId?: string): Promise<() => void> {
    if (signal?.aborted) throw new Error('Execution wait cancelled');
    return new Promise((resolve, reject) => {
      const lane = chatId === undefined ? '\u0000anonymous' : `chat:${chatId}`;
      let laneOrder = this.laneOrders.get(lane);
      if (laneOrder === undefined) {
        laneOrder = this.nextLaneOrder++;
        this.laneOrders.set(lane, laneOrder);
      }
      const waiter: Waiter = { resolve, reject, queuedAt: Date.now(), lane, laneOrder, ...(signal ? { signal } : {}), ...(chatId ? { chatId } : {}) };
      if (signal) {
        waiter.abort = () => {
          this.waiters = this.waiters.filter((item) => item !== waiter);
          if (!this.activeByLane.has(lane) && !this.waiters.some((item) => item.lane === lane)) this.laneOrders.delete(lane);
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
    const starved = this.active === 0 && this.waiters.length > 0 && Date.now() - (this.waiters[0]?.queuedAt ?? Date.now()) >= STARVATION_MS;
    if (state.paused && !starved) return;
    const limit = starved ? 1 : state.effectiveConcurrentChats;
    while (this.waiters.length > 0 && this.active < limit) {
      const first = this.waiters[0];
      const next = starved && first ? { index: 0, lane: first.lane } : this.nextEligible();
      if (!next) break;
      const { index, lane } = next;
      const waiter = this.waiters.splice(index, 1)[0];
      if (!waiter || waiter.signal?.aborted) continue;
      this.lastScheduledOrder = waiter.laneOrder;
      if (waiter.abort) waiter.signal?.removeEventListener('abort', waiter.abort);
      this.active += 1;
      this.activeByLane.set(lane, (this.activeByLane.get(lane) ?? 0) + 1);
      if (waiter.chatId) this.activeByChat.set(waiter.chatId, (this.activeByChat.get(waiter.chatId) ?? 0) + 1);
      let released = false;
      waiter.resolve(() => {
        if (released) return;
        released = true;
        this.active = Math.max(0, this.active - 1);
        const laneRemaining = (this.activeByLane.get(lane) ?? 1) - 1;
        if (laneRemaining <= 0) this.activeByLane.delete(lane); else this.activeByLane.set(lane, laneRemaining);
        if (!this.activeByLane.has(lane) && !this.waiters.some((item) => item.lane === lane)) this.laneOrders.delete(lane);
        if (waiter.chatId) {
          const remaining = (this.activeByChat.get(waiter.chatId) ?? 1) - 1;
          if (remaining <= 0) this.activeByChat.delete(waiter.chatId); else this.activeByChat.set(waiter.chatId, remaining);
        }
        this.drain();
      });
    }
  }

  private nextEligible(): { index: number; lane: string } | null {
    const firstByLane = new Map<string, { lane: string; index: number; order: number; active: number }>();
    this.waiters.forEach((waiter, index) => {
      if (!firstByLane.has(waiter.lane)) firstByLane.set(waiter.lane, { lane: waiter.lane, index, order: waiter.laneOrder, active: this.activeByLane.get(waiter.lane) ?? 0 });
    });
    for (const { lane, index } of orderCandidates(this.algorithm, [...firstByLane.values()], this.lastScheduledOrder)) {
      const waiter = this.waiters[index];
      if (waiter && this.eligible(waiter)) return { index, lane };
    }
    return null;
  }

  private eligible(waiter: Waiter): boolean {
    if (!waiter.chatId) return true;
    const chat = this.chatSettings(waiter.chatId);
    if ((this.activeByChat.get(waiter.chatId) ?? 0) >= chat.maxConcurrentTurns) return false;
    if (this.temperatureC !== null && this.temperatureC >= Math.min(this.thresholdC, chat.temperatureLimitC)) return false;
    const availableMiB = this.memory() / (1024 * 1024);
    return availableMiB >= this.memoryReserveMiB + chat.memoryBudgetMiB;
  }
}
