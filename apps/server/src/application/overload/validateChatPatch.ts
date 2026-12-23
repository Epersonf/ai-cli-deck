import { OVERLOAD_LIMITS as L } from './overloadLimits.js';
import type { ChatOverloadSettings } from './ChatOverloadSettings.js';

const inRange = (value: number | null, range: { min: number; max: number }): boolean => value === null || (Number.isInteger(value) && value >= range.min && value <= range.max);

/** The valid part of a chat's overrides; throws a readable error for a value out of range. */
export function validateChatPatch(value: Partial<ChatOverloadSettings>): Partial<ChatOverloadSettings> {
  const result: Partial<ChatOverloadSettings> = {};
  if (value.maxConcurrentTurns !== undefined) {
    if (!inRange(value.maxConcurrentTurns, { min: 1, max: L.maxChats })) throw new Error(`Chat simultaneous turn limit must be between 1 and ${L.maxChats}`);
    result.maxConcurrentTurns = value.maxConcurrentTurns;
  }
  if (value.temperatureLimitC !== undefined) {
    if (value.temperatureLimitC !== null && (!Number.isFinite(value.temperatureLimitC) || value.temperatureLimitC < L.temperatureC.min || value.temperatureLimitC > L.temperatureC.max)) throw new Error(`Chat temperature limit must be between ${L.temperatureC.min} and ${L.temperatureC.max} °C`);
    result.temperatureLimitC = value.temperatureLimitC === null ? null : Math.round(value.temperatureLimitC * 10) / 10;
  }
  if (value.memoryBudgetMiB !== undefined) {
    if (!inRange(value.memoryBudgetMiB, L.memoryPerChatMiB)) throw new Error(`Chat memory budget must be between ${L.memoryPerChatMiB.min} and ${L.memoryPerChatMiB.max} MiB`);
    result.memoryBudgetMiB = value.memoryBudgetMiB;
  }
  if (value.memoryLimitMiB !== undefined) {
    if (!inRange(value.memoryLimitMiB, L.chatMemoryLimitMiB)) throw new Error(`Chat memory limit must be between ${L.chatMemoryLimitMiB.min} and ${L.chatMemoryLimitMiB.max} MiB`);
    result.memoryLimitMiB = value.memoryLimitMiB;
  }
  if (value.cpuLimitPercent !== undefined) {
    if (!inRange(value.cpuLimitPercent, L.chatCpuPercent)) throw new Error(`Chat CPU limit must be between ${L.chatCpuPercent.min} and ${L.chatCpuPercent.max} percent`);
    result.cpuLimitPercent = value.cpuLimitPercent;
  }
  return result;
}
