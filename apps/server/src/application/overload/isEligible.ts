import type { ChatOverloadSettings } from './ChatOverloadSettings.js';
import type { ChatUsage } from '../usage/ChatUsage.js';

interface EligibilityInput {
  chat: ChatOverloadSettings;
  activeForChat: number;
  temperatureC: number | null;
  availableMiB: number;
  reserveMiB: number | null;
  used: ChatUsage | null;
}

/** Whether a chat's next turn may start now: under its own turn, heat, real RAM/CPU and free-memory limits. */
export function isEligible(input: EligibilityInput): boolean {
  const { chat, used } = input;
  if (input.activeForChat >= chat.maxConcurrentTurns) return false;
  if (input.temperatureC !== null && chat.temperatureLimitC !== null && input.temperatureC >= chat.temperatureLimitC) return false;
  if (used && ((chat.memoryLimitMiB !== null && used.memoryMiB >= chat.memoryLimitMiB) || (chat.cpuLimitPercent !== null && used.cpuPercent >= chat.cpuLimitPercent))) return false;
  return input.availableMiB >= (input.reserveMiB ?? 0) + (chat.memoryBudgetMiB ?? 0);
}
