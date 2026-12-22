/** The ranges overload settings may take. */
export const OVERLOAD_LIMITS = {
  maxChats: 32,
  temperatureC: { min: 35, max: 50 },
  memoryReserveMiB: { min: 512, max: 8192 },
  memoryPerChatMiB: { min: 128, max: 2048 },
  chatMemoryLimitMiB: { min: 128, max: 16384 },
  chatCpuPercent: { min: 5, max: 100 },
  cpuPausePercent: { min: 50, max: 95 },
} as const;
