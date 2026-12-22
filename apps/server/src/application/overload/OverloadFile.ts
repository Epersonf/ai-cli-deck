import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

/** The overload settings file: read once, written whole and atomically (one write at a time). */
export class OverloadFile {
  private tail: Promise<void> = Promise.resolve();

  constructor(private readonly path: string | undefined) {}

  async read(): Promise<unknown> {
    if (!this.path) return null;
    return JSON.parse(await readFile(this.path, 'utf8')) as unknown;
  }

  async write(content: string): Promise<void> {
    const path = this.path;
    if (!path) return;
    this.tail = this.tail.catch(() => undefined).then(async () => {
      await mkdir(dirname(path), { recursive: true });
      const temporary = `${path}.${randomUUID()}.tmp`;
      await writeFile(temporary, `${content}\n`, { mode: 0o600 });
      await rename(temporary, path);
    });
    await this.tail;
  }
}
