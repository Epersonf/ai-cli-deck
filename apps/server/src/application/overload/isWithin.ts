import type { Limit } from './Limit.js';

/** Whether `value` is no looser than `ceiling`; a removed limit (null) is the loosest of all. */
export function isWithin(value: Limit, ceiling: Limit): boolean {
  if (ceiling === null) return true;
  return value !== null && value <= ceiling;
}

/** The stricter of two limits; a removed limit never tightens the other. */
export function stricter(a: Limit, b: Limit): Limit {
  if (a === null) return b;
  if (b === null) return a;
  return Math.min(a, b);
}
