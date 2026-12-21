import { lstat, opendir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { homedir } from 'node:os';
import { invalid } from '../../domain/errors.js';
import { resolveInside } from './pathGuard.js';

export type StorageEntry = { name: string; path: string; kind: 'file' | 'directory' | 'symlink'; bytes: number };
export type StorageReport = {
  path: string;
  entries: StorageEntry[];
  scannedEntries: number;
  complete: boolean;
  skippedMounts: number;
};

const MAX_ENTRIES = 20_000;
const MAX_MS = 15_000;

/** Read-only, bounded inventory of files visible to this Deck process; symlinks and other filesystems are skipped. */
export class StorageInspector {
  constructor(private readonly rootPath = process.env['DECK_STORAGE_ROOT'] ?? homedir()) {}

  async list(input = '/', limit = 100): Promise<StorageReport> {
    const rootPath = await resolveInside(this.rootPath, '');
    const root = await lstat(rootPath);
    const relative = input.replace(/^\/+/, '');
    const target = await resolveInside(rootPath, relative);
    const info = await lstat(target);
    if (info.dev !== root.dev) throw invalid('Storage path is on a different filesystem');
    if (!info.isDirectory()) {
      return {
        path: target,
        entries: [{ name: basename(target) || '/', path: target, kind: info.isSymbolicLink() ? 'symlink' : 'file', bytes: info.size }],
        scannedEntries: 1,
        complete: true,
        skippedMounts: 0,
      };
    }

    const totals = new Map<string, StorageEntry>();
    let scannedEntries = 0;
    let skippedMounts = 0;
    let complete = true;
    const deadline = Date.now() + MAX_MS;
    const pending: string[] = [];
    const topDirectory = await opendir(target);
    for await (const entry of topDirectory) {
      if (scannedEntries >= MAX_ENTRIES || Date.now() >= deadline) {
        complete = false;
        break;
      }
      const path = join(target, entry.name);
      const child = await lstat(path).catch(() => null);
      scannedEntries += 1;
      if (!child) {
        complete = false;
        continue;
      }
      totals.set(path, {
        name: entry.name,
        path,
        kind: child.isSymbolicLink() ? 'symlink' : child.isDirectory() ? 'directory' : 'file',
        bytes: child.isDirectory() ? 0 : child.size,
      });
      if (child.isDirectory()) {
        if (child.dev === root.dev) pending.push(path);
        else skippedMounts += 1;
      }
    }
    while (pending.length > 0) {
      if (scannedEntries >= MAX_ENTRIES || Date.now() >= deadline) {
        complete = false;
        break;
      }
      const directory = pending.pop();
      if (directory === undefined) continue;
      const contents = await opendir(directory).catch(() => null);
      if (!contents) {
        complete = false;
        continue;
      }
      for await (const entry of contents) {
        if (scannedEntries >= MAX_ENTRIES || Date.now() >= deadline) {
          complete = false;
          break;
        }
        const childPath = join(directory, entry.name);
        const child = await lstat(childPath).catch(() => null);
        scannedEntries += 1;
        if (!child) {
          complete = false;
          continue;
        }
        if (child.dev !== root.dev) {
          skippedMounts += 1;
          continue;
        }
        if (child.isSymbolicLink()) {
          const relative = childPath.slice(target.length).replace(/^\//, '');
          const bucket = totals.get(join(target, relative.split('/')[0] ?? ''));
          if (bucket) bucket.bytes += child.size;
          continue;
        }
        const relative = childPath.slice(target.length).replace(/^\//, '');
        const bucket = totals.get(join(target, relative.split('/')[0] ?? ''));
        if (bucket && child.isFile()) bucket.bytes += child.size;
        if (child.isDirectory()) pending.push(childPath);
      }
      if (!complete) break;
    }

    const entries = [...totals.values()].sort((a, b) => b.bytes - a.bytes || a.name.localeCompare(b.name));
    return {
      path: target,
      entries: entries.slice(0, Math.min(Math.max(Math.trunc(limit), 1), 200)),
      scannedEntries,
      complete,
      skippedMounts,
    };
  }
}
