import { timingSafeEqual } from 'node:crypto';

/** Compares the code a client sent with the one on the owner's screen, without leaking how much matched. */
export function codeMatches(expected: string, given: string): boolean {
  const a = Buffer.from(expected);
  const b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}
