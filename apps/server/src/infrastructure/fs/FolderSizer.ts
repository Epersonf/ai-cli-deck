import { lstat, readdir } from 'node:fs/promises';
import type { Stats } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative as relativePath, resolve, sep } from 'node:path';
import { DeckError } from '../../domain/errors.js';
import { resolveBrowse } from './pathGuard.js';

/** Measures regular files under a workspace path without following symbolic links. */
export class FolderSizer {
  constructor(
    private readonly fs: { lstat(path: string): Promise<Stats>; readdir(path: string): Promise<string[]> } = { lstat, readdir },
  ) {}

  async size(root: string, relative: string): Promise<number> {
    if (relative.includes('\0') || isAbsolute(relative)) throw new Error('Invalid path');
    const lexicalRoot = resolve(root);
    const lexicalTarget = resolve(lexicalRoot, relative || '.');
    const fromRoot = relativePath(lexicalRoot, lexicalTarget);
    if (fromRoot === '..' || fromRoot.startsWith(`..${sep}`)) throw new Error('Path escapes the workspace root');
    let start: string;
    try {
      start = relative === ''
        ? await resolveBrowse(root, '')
        : join(await resolveBrowse(root, dirname(relative)), basename(relative));
    } catch (error) {
      if ((error instanceof DeckError && error.kind === 'not-found') || this.skippable(error)) return 0;
      throw error;
    }
    const first = await this.stat(start);
    if (!first) return 0;
    if (!first.isDirectory()) return first.size;

    let total = 0;
    const pending = [start];
    while (pending.length > 0) {
      const directory = pending.pop();
      if (directory === undefined) continue;
      for (const name of await this.names(directory)) {
        const path = join(directory, name);
        const info = await this.stat(path);
        if (!info) continue;
        if (info.isDirectory()) pending.push(path);
        else if (!info.isSymbolicLink()) total += info.size;
      }
    }
    return total;
  }

  private async stat(path: string): Promise<Stats | null> {
    try { return await this.fs.lstat(path); }
    catch (error) { if (this.skippable(error)) return null; throw error; }
  }

  private async names(path: string): Promise<string[]> {
    try { return await this.fs.readdir(path); }
    catch (error) { if (this.skippable(error)) return []; throw error; }
  }

  private skippable(error: unknown): boolean {
    const code = (error as NodeJS.ErrnoException | null)?.code;
    return code === 'ENOSYS' || code === 'ENOENT' || code === 'EACCES' || code === 'EPERM' || code === 'ESTALE';
  }
}
