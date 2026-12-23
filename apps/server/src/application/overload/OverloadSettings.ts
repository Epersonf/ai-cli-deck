import type { Limit } from './Limit.js';
import type { SchedulingAlgorithm } from '../SchedulingAlgorithm.js';
import type { SchedulingGranularity } from '../SchedulingGranularity.js';

export interface OverloadSettings {
  maxConcurrentChats: number;
  temperatureLimitC: Limit;
  memoryReserveMiB: Limit;
  memoryPerChatMiB: Limit;
  cpuPausePercent: Limit;
  schedulingAlgorithm: SchedulingAlgorithm;
  schedulingGranularity: SchedulingGranularity;
  /** What one chat's agent processes may use before its new commands wait (never killed). */
  chatMemoryLimitMiB: Limit;
  chatCpuLimitPercent: Limit;
}
