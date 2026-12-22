import type { SchedulingAlgorithm } from '../SchedulingAlgorithm.js';
import type { SchedulingGranularity } from '../SchedulingGranularity.js';

export interface OverloadSettings {
  maxConcurrentChats: number;
  temperatureLimitC: number;
  memoryReserveMiB: number;
  memoryPerChatMiB: number;
  cpuPausePercent: number;
  schedulingAlgorithm: SchedulingAlgorithm;
  schedulingGranularity: SchedulingGranularity;
  /** What one chat's agent processes may use before its new commands wait (never killed). */
  chatMemoryLimitMiB: number;
  chatCpuLimitPercent: number;
}
