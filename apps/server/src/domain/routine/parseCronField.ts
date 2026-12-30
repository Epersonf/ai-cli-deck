import { invalid } from '../errors.js';

/** One cron field: `*`, numbers, lists, ranges and steps, within `min`..`max`. */
export function parseCronField(text: string, min: number, max: number): Set<number> {
  const values = new Set<number>();
  for (const part of text.split(',')) {
    const match = /^(\*|\d+(?:-\d+)?)(?:\/(\d+))?$/.exec(part);
    const [, range = '', stepText] = match ?? [];
    const step = stepText === undefined ? 1 : Number(stepText);
    const [first, last] = range === '*' ? [min, max] : range.split('-').map(Number);
    const end = last ?? (stepText === undefined ? first : max);
    if (!match || step < 1 || first === undefined || end === undefined || first < min || end > max || first > end)
      throw invalid(`Invalid cron field "${part}" (allowed ${min}-${max})`);
    for (let value = first; value <= end; value += step) values.add(value);
  }
  return values;
}
