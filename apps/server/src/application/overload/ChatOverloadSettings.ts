export interface ChatOverloadSettings {
  maxConcurrentTurns: number;
  temperatureLimitC: number;
  memoryBudgetMiB: number;
  memoryLimitMiB: number;
  cpuLimitPercent: number;
}
