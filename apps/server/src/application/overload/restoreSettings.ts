import { SCHEDULING_ALGORITHMS, type SchedulingAlgorithm } from '../SchedulingAlgorithm.js';
import { SCHEDULING_GRANULARITIES, type SchedulingGranularity } from '../SchedulingGranularity.js';
import { OVERLOAD_LIMITS as L } from './overloadLimits.js';
import type { OverloadSettings } from './OverloadSettings.js';

const within = (value: unknown, range: { min: number; max: number }): value is number => typeof value === 'number' && value >= range.min && value <= range.max;
/** A saved ceiling: a value in range, or null when the person removed it. */
const ceiling = (value: unknown, range: { min: number; max: number }): number | null | undefined => value === null ? null : within(value, range) ? Math.floor(value) : undefined;

/** Takes from a saved file only the values still valid; anything corrupt or out of range keeps the current one. */
export function restoreSettings(current: OverloadSettings, saved: Partial<OverloadSettings>, legacyThresholdC: unknown): OverloadSettings {
  const next = { ...current };
  const temperature = saved.temperatureLimitC === undefined ? legacyThresholdC : saved.temperatureLimitC;
  if (temperature === null || within(temperature, L.temperatureC)) next.temperatureLimitC = temperature;
  if (within(saved.maxConcurrentChats, { min: 1, max: L.maxChats })) next.maxConcurrentChats = Math.floor(saved.maxConcurrentChats);
  const memoryReserveMiBSaved = ceiling(saved.memoryReserveMiB, L.memoryReserveMiB);
  if (memoryReserveMiBSaved !== undefined) next.memoryReserveMiB = memoryReserveMiBSaved;
  const memoryPerChatMiBSaved = ceiling(saved.memoryPerChatMiB, L.memoryPerChatMiB);
  if (memoryPerChatMiBSaved !== undefined) next.memoryPerChatMiB = memoryPerChatMiBSaved;
  const cpuPausePercentSaved = ceiling(saved.cpuPausePercent, L.cpuPausePercent);
  if (cpuPausePercentSaved !== undefined) next.cpuPausePercent = cpuPausePercentSaved;
  if (SCHEDULING_ALGORITHMS.includes(saved.schedulingAlgorithm as SchedulingAlgorithm)) next.schedulingAlgorithm = saved.schedulingAlgorithm as SchedulingAlgorithm;
  if (SCHEDULING_GRANULARITIES.includes(saved.schedulingGranularity as SchedulingGranularity)) next.schedulingGranularity = saved.schedulingGranularity as SchedulingGranularity;
  const chatMemoryLimitMiBSaved = ceiling(saved.chatMemoryLimitMiB, L.chatMemoryLimitMiB);
  if (chatMemoryLimitMiBSaved !== undefined) next.chatMemoryLimitMiB = chatMemoryLimitMiBSaved;
  const chatCpuLimitPercentSaved = ceiling(saved.chatCpuLimitPercent, L.chatCpuPercent);
  if (chatCpuLimitPercentSaved !== undefined) next.chatCpuLimitPercent = chatCpuLimitPercentSaved;
  return next;
}
