import { OVERLOAD_MESSAGES as M } from './overloadMessages.js';
import { OVERLOAD_LIMITS as L } from './overloadLimits.js';
import type { ChatOverloadSettings } from './ChatOverloadSettings.js';

const inRange = (value: number, range: { min: number; max: number }): boolean => Number.isInteger(value) && value >= range.min && value <= range.max;

/** The valid part of a chat's overrides; throws a readable error for a value out of range. */
export function validateChatPatch(value: Partial<ChatOverloadSettings>): Partial<ChatOverloadSettings> {
  const result: Partial<ChatOverloadSettings> = {};
  if (value.maxConcurrentTurns !== undefined) {
    if (!inRange(value.maxConcurrentTurns, { min: 1, max: L.maxChats })) throw new Error(M.chatTurns);
    result.maxConcurrentTurns = value.maxConcurrentTurns;
  }
  if (value.temperatureLimitC !== undefined) {
    if (!Number.isFinite(value.temperatureLimitC) || value.temperatureLimitC < L.temperatureC.min || value.temperatureLimitC > L.temperatureC.max) throw new Error(M.chatTemperature);
    result.temperatureLimitC = Math.round(value.temperatureLimitC * 10) / 10;
  }
  if (value.memoryBudgetMiB !== undefined) {
    if (!inRange(value.memoryBudgetMiB, L.memoryPerChatMiB)) throw new Error(M.chatMemoryBudget);
    result.memoryBudgetMiB = value.memoryBudgetMiB;
  }
  if (value.memoryLimitMiB !== undefined) {
    if (!inRange(value.memoryLimitMiB, L.chatMemoryLimitMiB)) throw new Error(M.chatMemoryLimit);
    result.memoryLimitMiB = value.memoryLimitMiB;
  }
  if (value.cpuLimitPercent !== undefined) {
    if (!inRange(value.cpuLimitPercent, L.chatCpuPercent)) throw new Error(M.chatCpuLimit);
    result.cpuLimitPercent = value.cpuLimitPercent;
  }
  return result;
}
