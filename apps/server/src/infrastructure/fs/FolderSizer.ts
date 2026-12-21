import { lstat, readdir } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { resolveBrowse } from './pathGuard.js';

/** Measures regular files under a workspace path without following symbolic links. */
export class FolderSizer {
  async size(root: string, relative: string): Promise<number> {
    const start =
      relative === ''
        ? await resolveBrowse(root, '')
        : join(await resolveBrowse(root, dirname(relative)), basename(relative));
    const first = await lstat(start);
    if (!first.isDirectory()) return first.size;

    let total = 0;
    const pending = [start];
    while (pending.length > 0) {
      const directory = pending.pop();
      if (directory === undefined) continue;
      for (const name of await readdir(directory)) {
        const path = join(directory, name);
        const info = await lstat(path);
        if (info.isDirectory()) pending.push(path);
        else if (!info.isSymbolicLink()) total += info.size;
      }
    }
    return total;
  }
}
