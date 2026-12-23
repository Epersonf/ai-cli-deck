import { totalmem } from 'node:os';
import type { HostLoad } from './HostLoad.js';
import type { OverloadSettings } from './OverloadSettings.js';
import type { ThermalSnapshot } from './ThermalSnapshot.js';

const MAX_QUEUE_PREVIEW = 200;
const MIB = 1024 * 1024;

interface SnapshotInput {
  settings: OverloadSettings;
  load: HostLoad;
  active: number;
  waiting: ReadonlyArray<{ chatId?: string; queuedAt: number }>;
  freeMemoryBytes: number;
}

/** What the overload screen and the external API show: load, limits, why something waits, and the queue. */
export function buildSnapshot({ settings: s, load, active, waiting, freeMemoryBytes }: SnapshotInput): ThermalSnapshot {
  const totalMemoryBytes = totalmem();
  const memorySlots = s.memoryPerChatMiB === null ? Infinity : Math.floor(Math.max(0, freeMemoryBytes - (s.memoryReserveMiB ?? 0) * MIB) / (s.memoryPerChatMiB * MIB));
  const cpuPaused = s.cpuPausePercent !== null && load.cpuPercent !== null && load.cpuPercent >= s.cpuPausePercent;
  const slots = Math.min(s.maxConcurrentChats, memorySlots, load.hot || cpuPaused ? 0 : s.maxConcurrentChats);
  const limitReason = slots < s.maxConcurrentChats
    ? `Running ${slots} of the configured ${s.maxConcurrentChats} at once: ${load.hot ? 'device temperature is at its limit' : cpuPaused ? 'CPU is saturated' : `free memory only fits ${memorySlots} chat(s) (reserve ${s.memoryReserveMiB} MiB, ${s.memoryPerChatMiB} MiB each)`}.`
    : null;
  const paused = load.hot || memorySlots === 0 || cpuPaused;
  const pauseReason = load.hot ? 'Device temperature reached its limit; new turns are queued.' : memorySlots === 0 ? 'Available memory is below the per-chat budget; new turns are queued.' : cpuPaused ? 'System CPU is saturated; new turns are queued.' : null;
  return {
    temperatureC: load.temperatureC,
    thresholdC: s.temperatureLimitC,
    activeChats: active,
    queuedChats: waiting.length,
    queue: waiting.slice(0, MAX_QUEUE_PREVIEW).map((waiter, index) => ({ chatId: waiter.chatId ?? null, position: index + 1, queuedAt: new Date(waiter.queuedAt).toISOString(), waitingMs: Math.max(0, Date.now() - waiter.queuedAt) })),
    queueTruncated: waiting.length > MAX_QUEUE_PREVIEW,
    queueReason: waiting.length > 0 ? pauseReason ?? `Waiting for a concurrency slot (limit ${s.maxConcurrentChats}).` : null,
    maxConcurrentChats: s.maxConcurrentChats,
    effectiveConcurrentChats: slots,
    limitReason,
    paused,
    reason: pauseReason,
    freeMemoryBytes,
    totalMemoryBytes,
    memoryUsedPercent: totalMemoryBytes > 0 ? Math.max(0, Math.min(100, (1 - freeMemoryBytes / totalMemoryBytes) * 100)) : 0,
    cpuPercent: load.cpuPercent,
    settings: s,
  };
}
