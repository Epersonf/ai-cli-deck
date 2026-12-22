import { SCHEDULING_ALGORITHMS, type SchedulingAlgorithm } from '../SchedulingAlgorithm.js';
import { SCHEDULING_GRANULARITIES, type SchedulingGranularity } from '../SchedulingGranularity.js';
import { OVERLOAD_LIMITS as L } from './overloadLimits.js';
import type { OverloadSettings } from './OverloadSettings.js';

const within = (value: unknown, range: { min: number; max: number }): value is number => typeof value === 'number' && value >= range.min && value <= range.max;

/** Takes from a saved file only the values still valid; anything corrupt or out of range keeps the current one. */
export function restoreSettings(current: OverloadSettings, saved: Partial<OverloadSettings>, legacyThresholdC: unknown): OverloadSettings {
  const next = { ...current };
  const temperature = saved.temperatureLimitC ?? legacyThresholdC;
  if (within(temperature, L.temperatureC)) next.temperatureLimitC = temperature;
  if (within(saved.maxConcurrentChats, { min: 1, max: L.maxChats })) next.maxConcurrentChats = Math.floor(saved.maxConcurrentChats);
  if (within(saved.memoryReserveMiB, L.memoryReserveMiB)) next.memoryReserveMiB = Math.floor(saved.memoryReserveMiB);
  if (within(saved.memoryPerChatMiB, L.memoryPerChatMiB)) next.memoryPerChatMiB = Math.floor(saved.memoryPerChatMiB);
  if (within(saved.cpuPausePercent, L.cpuPausePercent)) next.cpuPausePercent = Math.floor(saved.cpuPausePercent);
  if (SCHEDULING_ALGORITHMS.includes(saved.schedulingAlgorithm as SchedulingAlgorithm)) next.schedulingAlgorithm = saved.schedulingAlgorithm as SchedulingAlgorithm;
  if (SCHEDULING_GRANULARITIES.includes(saved.schedulingGranularity as SchedulingGranularity)) next.schedulingGranularity = saved.schedulingGranularity as SchedulingGranularity;
  if (within(saved.chatMemoryLimitMiB, L.chatMemoryLimitMiB)) next.chatMemoryLimitMiB = Math.floor(saved.chatMemoryLimitMiB);
  if (within(saved.chatCpuLimitPercent, L.chatCpuPercent)) next.chatCpuLimitPercent = Math.floor(saved.chatCpuLimitPercent);
  return next;
}
