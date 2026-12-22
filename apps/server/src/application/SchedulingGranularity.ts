/** What a round-robin turn is: one whole request, or one command the agent runs. */
export const SCHEDULING_GRANULARITIES = ['request', 'command'] as const;
export type SchedulingGranularity = (typeof SCHEDULING_GRANULARITIES)[number];
export const DEFAULT_SCHEDULING_GRANULARITY: SchedulingGranularity = 'request';
