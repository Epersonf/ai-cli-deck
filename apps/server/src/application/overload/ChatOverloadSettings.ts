import type { Limit } from './Limit.js';

export interface ChatOverloadSettings {
  maxConcurrentTurns: number;
  temperatureLimitC: Limit;
  memoryBudgetMiB: Limit;
  memoryLimitMiB: Limit;
  cpuLimitPercent: Limit;
}
