import { SCHEDULING_ALGORITHMS } from '../SchedulingAlgorithm.js';
import { SCHEDULING_GRANULARITIES } from '../SchedulingGranularity.js';
import { OVERLOAD_MESSAGES as M } from './overloadMessages.js';
import { OVERLOAD_LIMITS as L } from './overloadLimits.js';
import type { OverloadSettings } from './OverloadSettings.js';

const integerIn = (item: number, range: { min: number; max: number }): boolean => Number.isInteger(item) && item >= range.min && item <= range.max;

/** Throws a readable error when a setting is outside its range. */
export function validateOverloadSettings(value: OverloadSettings): void {
  if (!integerIn(value.maxConcurrentChats, { min: 1, max: L.maxChats })) throw new Error(M.maxChats);
  if (!Number.isFinite(value.temperatureLimitC) || value.temperatureLimitC < L.temperatureC.min || value.temperatureLimitC > L.temperatureC.max) throw new Error(M.temperature);
  if (!integerIn(value.memoryReserveMiB, L.memoryReserveMiB)) throw new Error(M.memoryReserve);
  if (!integerIn(value.memoryPerChatMiB, L.memoryPerChatMiB)) throw new Error(M.memoryPerChat);
  if (!SCHEDULING_ALGORITHMS.includes(value.schedulingAlgorithm)) throw new Error(M.algorithm(SCHEDULING_ALGORITHMS.join(', ')));
  if (!SCHEDULING_GRANULARITIES.includes(value.schedulingGranularity)) throw new Error(M.granularity(SCHEDULING_GRANULARITIES.join(', ')));
  if (!integerIn(value.chatMemoryLimitMiB, L.chatMemoryLimitMiB)) throw new Error(M.chatMemoryLimit);
  if (!integerIn(value.chatCpuLimitPercent, L.chatCpuPercent)) throw new Error(M.chatCpuLimit);
  if (!integerIn(value.cpuPausePercent, L.cpuPausePercent)) throw new Error(M.cpuPause);
}
