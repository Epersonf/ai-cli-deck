import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { LuaPluginRecord, LuaPluginStorePort } from '../../application/LuaPluginStorePort.js';

const ID = /^[a-z][a-z0-9_-]{0,39}$/;

/** Stores agent-authored Lua source and enabled state as private config files. */
export class FileLuaPluginStore implements LuaPluginStorePort {
  constructor(private readonly dir: string) {}

  async load(): Promise<LuaPluginRecord[]> {
    await mkdir(this.dir, { recursive: true });
    const records: LuaPluginRecord[] = [];
    for (const file of (await readdir(this.dir)).sort()) {
      if (!file.endsWith('.lua')) continue;
      const id = file.slice(0, -4);
      if (!ID.test(id)) continue;
      const source = await readFile(join(this.dir, file), 'utf8');
      const enabled = await readFile(this.disabledPath(id)).then(() => false).catch(() => true);
      records.push({ id, source, enabled });
    }
    return records;
  }

  async add(id: string, source: string): Promise<void> {
    this.assertId(id);
    await mkdir(this.dir, { recursive: true });
    await writeFile(this.sourcePath(id), source, { flag: 'wx', mode: 0o600 });
  }

  async setEnabled(id: string, enabled: boolean): Promise<void> {
    this.assertId(id);
    if (enabled) await rm(this.disabledPath(id), { force: true });
    else await writeFile(this.disabledPath(id), '', { mode: 0o600 });
  }

  async remove(id: string): Promise<void> {
    this.assertId(id);
    await Promise.all([
      rm(this.sourcePath(id), { force: true }),
      rm(this.disabledPath(id), { force: true }),
    ]);
  }

  private assertId(id: string): void {
    if (!ID.test(id)) throw new Error('Invalid Lua plugin id');
  }

  private sourcePath(id: string): string { return join(this.dir, `${id}.lua`); }
  private disabledPath(id: string): string { return join(this.dir, `${id}.disabled`); }
}
