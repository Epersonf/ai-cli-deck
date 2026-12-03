import { dirname } from 'node:path';
import { notFound } from '../domain/errors.js';
import type { SystemPort } from '../domain/ports.js';

/** Returns the nearest existing parent when a saved working directory has been removed. */
export async function recoverDirectory(path: string, system: SystemPort): Promise<string> {
  if (await system.isDirectory(path)) return path;
  let candidate = dirname(path);
  while (!(await system.isDirectory(candidate))) {
    const parent = dirname(candidate);
    if (parent === candidate) {
      candidate = system.homeDir();
      break;
    }
    candidate = parent;
  }
  if (!(await system.isDirectory(candidate))) throw notFound(`Folder ${path}`);
  return candidate;
}
