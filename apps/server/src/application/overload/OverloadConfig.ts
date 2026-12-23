import { DEFAULT_SCHEDULING_ALGORITHM } from '../SchedulingAlgorithm.js';
import { DEFAULT_SCHEDULING_GRANULARITY } from '../SchedulingGranularity.js';
import type { ChatOverloadSettings } from './ChatOverloadSettings.js';
import { isWithin, stricter } from './isWithin.js';
import { OVERLOAD_LIMITS as L } from './overloadLimits.js';
import { OverloadFile } from './OverloadFile.js';
import type { OverloadSettings } from './OverloadSettings.js';
import type { ResourceAuditEntry } from './ResourceAuditEntry.js';
import { restoreSettings } from './restoreSettings.js';
import { validateChatPatch } from './validateChatPatch.js';
import { validateOverloadSettings } from './validateOverloadSettings.js';

type Actor = ResourceAuditEntry['actor'];
const MAX_AUDIT = 500;

/** The overload limits (general and per chat), who changed them, and their file. */
export class OverloadConfig {
  private current: OverloadSettings;
  private readonly perChat = new Map<string, Partial<ChatOverloadSettings>>();
  private changes: ResourceAuditEntry[] = [];
  private readonly file: OverloadFile;

  constructor(maxConcurrentChats: number, path?: string) {
    const max = Number.isFinite(maxConcurrentChats) ? Math.max(1, Math.min(L.maxChats, Math.floor(maxConcurrentChats))) : 10;
    this.current = { maxConcurrentChats: max, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95, schedulingAlgorithm: DEFAULT_SCHEDULING_ALGORITHM, schedulingGranularity: DEFAULT_SCHEDULING_GRANULARITY, chatMemoryLimitMiB: 2048, chatCpuLimitPercent: 100 };
    this.file = new OverloadFile(path);
  }

  settings(): OverloadSettings { return { ...this.current }; }

  chat(chatId: string): ChatOverloadSettings {
    const own = this.perChat.get(chatId) ?? {};
    const g = this.current;
    return { maxConcurrentTurns: own.maxConcurrentTurns ?? 1, temperatureLimitC: own.temperatureLimitC === undefined ? g.temperatureLimitC : own.temperatureLimitC, memoryBudgetMiB: own.memoryBudgetMiB === undefined ? g.memoryPerChatMiB : own.memoryBudgetMiB, memoryLimitMiB: own.memoryLimitMiB === undefined ? g.chatMemoryLimitMiB : own.memoryLimitMiB, cpuLimitPercent: own.cpuLimitPercent === undefined ? g.chatCpuLimitPercent : own.cpuLimitPercent };
  }

  audit(): ResourceAuditEntry[] { return this.changes.map((entry) => structuredClone(entry)); }

  async restore(): Promise<void> {
    try {
      const saved = await this.file.read() as { thresholdC?: unknown; settings?: Partial<OverloadSettings>; chatSettings?: Record<string, Partial<ChatOverloadSettings>>; audit?: ResourceAuditEntry[] } | null;
      if (!saved) return;
      this.current = restoreSettings(this.current, saved.settings ?? {}, saved.thresholdC);
      for (const [id, chat] of Object.entries(saved.chatSettings ?? {})) {
        try { this.perChat.set(id, validateChatPatch(chat)); } catch { /* Ignore corrupt or stale chat values safely. */ }
      }
      this.changes = Array.isArray(saved.audit) ? saved.audit.filter((item) => item && typeof item.at === 'string' && (item.actor === 'deck-ui' || item.actor === 'external-ai-client')).slice(-MAX_AUDIT) : [];
      this.normalize();
    } catch { /* First run uses the safe default. */ }
  }

  async update(patch: Partial<OverloadSettings>, actor: Actor): Promise<void> {
    const next = { ...this.current, ...patch };
    validateOverloadSettings(next);
    const before = this.settings();
    this.current = { ...next, temperatureLimitC: next.temperatureLimitC === null ? null : Math.round(next.temperatureLimitC * 10) / 10 };
    this.normalize(actor);
    this.record(actor, 'global', 'global', before, this.settings());
    await this.save();
  }

  async updateChat(chatId: string, patch: Partial<ChatOverloadSettings>, actor: Actor): Promise<ChatOverloadSettings> {
    if (!/^[A-Za-z0-9._-]{1,128}$/.test(chatId)) throw new Error('Invalid chat id');
    const before = this.chat(chatId);
    const next = { ...before, ...validateChatPatch(patch) };
    const g = this.current;
    if (next.maxConcurrentTurns > g.maxConcurrentChats || !isWithin(next.temperatureLimitC, g.temperatureLimitC) || !isWithin(next.memoryBudgetMiB, g.memoryPerChatMiB) || !isWithin(next.memoryLimitMiB, g.chatMemoryLimitMiB) || !isWithin(next.cpuLimitPercent, g.chatCpuLimitPercent)) throw new Error('Chat limits cannot exceed the global limit');
    this.perChat.set(chatId, next);
    this.record(actor, 'chat', chatId, before, next);
    await this.save();
    return next;
  }

  /** A chat override never exceeds the general limit, even after the general one was lowered. */
  private normalize(actor?: Actor): void {
    const g = this.current;
    for (const [chatId, value] of this.perChat) {
      const before = this.chat(chatId);
      const next = { maxConcurrentTurns: Math.min(value.maxConcurrentTurns ?? 1, g.maxConcurrentChats), temperatureLimitC: stricter(before.temperatureLimitC, g.temperatureLimitC), memoryBudgetMiB: stricter(before.memoryBudgetMiB, g.memoryPerChatMiB), memoryLimitMiB: stricter(before.memoryLimitMiB, g.chatMemoryLimitMiB), cpuLimitPercent: stricter(before.cpuLimitPercent, g.chatCpuLimitPercent) };
      if (JSON.stringify(before) === JSON.stringify(next)) continue;
      this.perChat.set(chatId, next);
      if (actor) this.record(actor, 'chat', chatId, before, next);
    }
  }

  private record(actor: Actor, scope: ResourceAuditEntry['scope'], target: string, before: object, after: object): void {
    const oldValues = before as Record<string, unknown>;
    const newValues = after as Record<string, unknown>;
    const changed = Object.fromEntries(Object.keys(newValues).filter((key) => oldValues[key] !== newValues[key]).map((key) => [key, { before: oldValues[key], after: newValues[key] }]));
    if (Object.keys(changed).length === 0) return;
    this.changes.push({ at: new Date().toISOString(), actor, scope, target, changed });
    if (this.changes.length > MAX_AUDIT) this.changes.splice(0, this.changes.length - MAX_AUDIT);
  }

  private save(): Promise<void> {
    return this.file.write(JSON.stringify({ version: 1, settings: this.settings(), chatSettings: Object.fromEntries(this.perChat), audit: this.changes }));
  }
}
