import { totalmem } from 'node:os';
import { OVERLOAD_MESSAGES as M } from './overloadMessages.js';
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
  const memorySlots = Math.floor(Math.max(0, freeMemoryBytes - s.memoryReserveMiB * MIB) / (s.memoryPerChatMiB * MIB));
  const cpuPaused = load.cpuPercent !== null && load.cpuPercent >= s.cpuPausePercent;
  const slots = Math.min(s.maxConcurrentChats, memorySlots, load.hot || cpuPaused ? 0 : s.maxConcurrentChats);
  const cause = load.hot ? M.hot : cpuPaused ? M.cpuSaturated : M.memoryFits(memorySlots, s.memoryReserveMiB, s.memoryPerChatMiB);
  const limitReason = slots < s.maxConcurrentChats ? M.limitedTo(slots, s.maxConcurrentChats, cause.charAt(0).toLowerCase() + cause.slice(1)) : null;
  const paused = load.hot || memorySlots === 0 || cpuPaused;
  const pauseCause = load.hot ? M.hot : memorySlots === 0 ? M.lowMemory : cpuPaused ? M.cpuSaturated : null;
  const pauseReason = pauseCause ? M.newTurnsQueued(pauseCause) : null;
  return {
    temperatureC: load.temperatureC,
    thresholdC: s.temperatureLimitC,
    activeChats: active,
    queuedChats: waiting.length,
    queue: waiting.slice(0, MAX_QUEUE_PREVIEW).map((waiter, index) => ({ chatId: waiter.chatId ?? null, position: index + 1, queuedAt: new Date(waiter.queuedAt).toISOString(), waitingMs: Math.max(0, Date.now() - waiter.queuedAt) })),
    queueTruncated: waiting.length > MAX_QUEUE_PREVIEW,
    queueReason: waiting.length > 0 ? pauseReason ?? M.waitingForSlot(s.maxConcurrentChats) : null,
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
