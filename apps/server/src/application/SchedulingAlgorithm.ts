/** How queued chat turns are picked when a slot frees up. */
export const SCHEDULING_ALGORITHMS = ['round-robin', 'fifo', 'fewest-active'] as const;
export type SchedulingAlgorithm = (typeof SCHEDULING_ALGORITHMS)[number];
export const DEFAULT_SCHEDULING_ALGORITHM: SchedulingAlgorithm = 'round-robin';

/** A chat lane that has work waiting: where its oldest waiter sits and how much it already runs. */
export interface LaneCandidate {
  lane: string;
  index: number;
  order: number;
  active: number;
}

/** Ready-made presets users can pick by name. */
export const SCHEDULING_PRESETS: Record<SchedulingAlgorithm, string> = {
  'round-robin': 'Each chat takes a turn in rotation; nobody starves (default).',
  fifo: 'Strictly in arrival order.',
  'fewest-active': 'The chat running the fewest turns goes first; ties rotate.',
};

/** Returns the candidates in the order they should be tried. */
export function orderCandidates(
  algorithm: SchedulingAlgorithm,
  lanes: LaneCandidate[],
  lastOrder: number,
): LaneCandidate[] {
  if (algorithm === 'fifo') return [...lanes].sort((a, b) => a.index - b.index);
  const rotated = rotateAfter(
    [...lanes].sort((a, b) => a.order - b.order),
    lastOrder,
  );
  if (algorithm === 'fewest-active') return rotated.sort((a, b) => a.active - b.active);
  return rotated;
}

function rotateAfter(sorted: LaneCandidate[], lastOrder: number): LaneCandidate[] {
  const start = sorted.findIndex((lane) => lane.order > lastOrder);
  return start <= 0 ? sorted : [...sorted.slice(start), ...sorted.slice(0, start)];
}
