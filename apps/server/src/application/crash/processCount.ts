import { readdirSync } from 'node:fs';

/**
 * How many processes exist right now (the numbered entries of /proc). Android kills an app's child processes when
 * there are too many of them (32 by default), so a count near that limit before a restart is the likely cause.
 */
export function processCount(procDir = '/proc'): number | null {
  try {
    return readdirSync(procDir).filter((name) => /^\d+$/.test(name)).length;
  } catch {
    return null;
  }
}
