import { SCHEDULING_ALGORITHMS } from '../SchedulingAlgorithm.js';
import { SCHEDULING_GRANULARITIES } from '../SchedulingGranularity.js';
import { OVERLOAD_LIMITS as L } from './overloadLimits.js';
import type { OverloadSettings } from './OverloadSettings.js';

const integerIn = (item: number, range: { min: number; max: number }): boolean => Number.isInteger(item) && item >= range.min && item <= range.max;

/** Throws a readable error when a setting is outside its range. */
export function validateOverloadSettings(value: OverloadSettings): void {
  if (!integerIn(value.maxConcurrentChats, { min: 1, max: L.maxChats })) throw new Error(`Maximum simultaneous chats must be between 1 and ${L.maxChats}`);
  if (!Number.isFinite(value.temperatureLimitC) || value.temperatureLimitC < L.temperatureC.min || value.temperatureLimitC > L.temperatureC.max) throw new Error(`Temperature limit must be between ${L.temperatureC.min} and ${L.temperatureC.max} °C`);
  if (!integerIn(value.memoryReserveMiB, L.memoryReserveMiB)) throw new Error(`Memory reserve must be between ${L.memoryReserveMiB.min} and ${L.memoryReserveMiB.max} MiB`);
  if (!integerIn(value.memoryPerChatMiB, L.memoryPerChatMiB)) throw new Error(`Per-chat memory budget must be between ${L.memoryPerChatMiB.min} and ${L.memoryPerChatMiB.max} MiB`);
  if (!SCHEDULING_ALGORITHMS.includes(value.schedulingAlgorithm)) throw new Error(`Scheduling algorithm must be one of ${SCHEDULING_ALGORITHMS.join(', ')}`);
  if (!SCHEDULING_GRANULARITIES.includes(value.schedulingGranularity)) throw new Error(`Scheduling granularity must be one of ${SCHEDULING_GRANULARITIES.join(', ')}`);
  if (!integerIn(value.chatMemoryLimitMiB, L.chatMemoryLimitMiB)) throw new Error(`Chat memory limit must be between ${L.chatMemoryLimitMiB.min} and ${L.chatMemoryLimitMiB.max} MiB`);
  if (!integerIn(value.chatCpuLimitPercent, L.chatCpuPercent)) throw new Error(`Chat CPU limit must be between ${L.chatCpuPercent.min} and ${L.chatCpuPercent.max} percent`);
  if (!integerIn(value.cpuPausePercent, L.cpuPausePercent)) throw new Error('CPU pause limit must be between 50 and 95 percent');
}
