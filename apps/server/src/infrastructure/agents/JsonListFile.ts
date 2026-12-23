import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

/** A list kept in one file readable only by the server's user, replaced whole and atomically on every save. */
export class JsonListFile<Item> {
  constructor(private readonly path: string) {}

  async load(): Promise<Item[]> {
    try {
      const parsed: unknown = JSON.parse(await readFile(this.path, 'utf8'));
      return Array.isArray(parsed) ? (parsed as Item[]) : [];
    } catch { return []; }
  }

  async save(items: Item[]): Promise<void> {
    await mkdir(dirname(this.path), { recursive: true });
    const temporary = `${this.path}.${randomUUID()}.tmp`;
    await writeFile(temporary, `${JSON.stringify(items, null, 2)}\n`, { mode: 0o600 });
    await rename(temporary, this.path);
  }
}
