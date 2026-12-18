import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { MemoryTreeSchema, type MemoryTree } from '@deck/shared';
import type { MemoryStorePort } from '../../application/MemoryService.js';
import { MemoryMarkdownCodec } from './MemoryMarkdownCodec.js';

const SAFE_ID = /^[a-zA-Z0-9_-]+$/;

/** Markdown is the canonical memory store; legacy JSON is intentionally ignored. */
export class MarkdownMemoryStore implements MemoryStorePort {
  private readonly codec = new MemoryMarkdownCodec();
  constructor(private readonly root: string) {}

  async loadAll(): Promise<Record<string, MemoryTree>> {
    const trees: Record<string, MemoryTree> = {};
    const global = await this.readScope('global');
    if (global) trees.global = global;
    const profiles = await readdir(join(this.root, 'profiles'), { withFileTypes: true }).catch(() => []);
    for (const profile of profiles.filter((item) => item.isDirectory() && SAFE_ID.test(item.name))) {
      const tree = await this.readScope(`profile:${profile.name}`);
      if (tree) trees[`profile:${profile.name}`] = tree;
    }
    for (const [key, tree] of Object.entries(trees))
      if (!await this.hasMarker(key)) await this.save(key, tree);
    return trees;
  }

  async save(key: string, tree: MemoryTree): Promise<void> {
    const dirs = this.scopeDirs(key);
    await Promise.all([mkdir(dirs.notes, { recursive: true, mode: 0o700 }), mkdir(dirs.folders, { recursive: true, mode: 0o700 })]);
    const expectedNotes = new Set<string>();
    for (const entry of tree.entries) {
      this.checkId(entry.id);
      for (const file of this.codec.noteFiles(entry)) {
        expectedNotes.add(file.name);
        await this.write(join(dirs.notes, file.name), file.text);
      }
    }
    const expectedFolders = new Set<string>();
    for (const folder of tree.folders) {
      this.checkId(folder.id);
      const file = this.codec.folderFile(folder);
      expectedFolders.add(file.name);
      await this.write(join(dirs.folders, file.name), file.text);
    }
    await Promise.all([
      this.removeStale(dirs.notes, expectedNotes),
      this.removeStale(dirs.folders, expectedFolders),
    ]);
    await this.write(join(dirs.scope, '.memory-v1'), '1\n');
  }

  async remove(key: string): Promise<void> {
    const dirs = this.scopeDirs(key);
    await rm(dirs.scope, { recursive: true, force: true });
  }

  private async readScope(key: string): Promise<MemoryTree | null> {
    const dirs = this.scopeDirs(key);
    const noteNames = (await readdir(dirs.notes).catch(() => [])).filter((name) => name.endsWith('.md'));
    const folderNames = (await readdir(dirs.folders).catch(() => [])).filter((name) => name.endsWith('.md'));
    if (noteNames.length + folderNames.length === 0) return null;
    const parts = new Map<string, Array<{ part: number; body: string; header: object }>>();
    for (const name of noteNames) {
      const decoded = this.codec.note(await readFile(join(dirs.notes, name), 'utf8'));
      if (!decoded) continue;
      const list = parts.get(decoded.header.id) ?? [];
      list.push({ part: decoded.header.part, body: decoded.body, header: decoded.header });
      parts.set(decoded.header.id, list);
    }
    const entries = [...parts.values()].flatMap((chunks) => {
      chunks.sort((a, b) => a.part - b.part);
      const first = chunks[0];
      if (!first) return [];
      const entry = this.codec.entry(first.header, chunks.map((part) => part.body).join('\n'));
      return entry ? [entry] : [];
    });
    const folders = (await Promise.all(folderNames.map(async (name) =>
      this.codec.folder(await readFile(join(dirs.folders, name), 'utf8')),
    ))).filter((folder) => folder !== null);
    return MemoryTreeSchema.parse({ entries, folders });
  }

  private scopeDirs(key: string): { scope: string; notes: string; folders: string } {
    const profile = key.slice('profile:'.length);
    if (key !== 'global' && (!key.startsWith('profile:') || !SAFE_ID.test(profile)))
      throw new Error(`Unsafe memory scope: ${key}`);
    const scope = key === 'global'
      ? join(this.root, 'global')
      : join(this.root, 'profiles', profile);
    return { scope, notes: join(scope, 'notes'), folders: join(scope, 'folders') };
  }

  private async hasMarker(key: string): Promise<boolean> {
    return (await readFile(join(this.scopeDirs(key).scope, '.memory-v1'), 'utf8').catch(() => '')) === '1\n';
  }

  private checkId(id: string): void {
    if (!SAFE_ID.test(id)) throw new Error(`Unsafe memory id: ${id}`);
  }

  private async write(path: string, contents: string): Promise<void> {
    const temp = `${path}.tmp`;
    await writeFile(temp, contents, { mode: 0o600 });
    await rename(temp, path);
  }

  private async removeStale(dir: string, keep: Set<string>): Promise<void> {
    const names = await readdir(dir);
    await Promise.all(names.filter((name) => !keep.has(name)).map((name) => rm(join(dir, name), { force: true })));
  }
}
