import type { OverloadSettings } from './OverloadSettings.js';

export interface ThermalSnapshot {
  temperatureC: number | null;
  thresholdC: number | null;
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
