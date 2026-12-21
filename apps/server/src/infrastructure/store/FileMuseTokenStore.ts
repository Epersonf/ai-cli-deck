import { chmod, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { MuseTokenStore } from '../../application/MuseTokenService.js';

/** Stores only Muse's SHA-256 token digest in a private config file. */
export class FileMuseTokenStore implements MuseTokenStore {
  private readonly path: string;

  constructor(configDir: string) {
    this.path = join(configDir, 'muse-token.sha256');
  }

  async load(): Promise<string | null> {
    const value = await readFile(this.path, 'utf8').catch(() => '');
    return /^[a-f0-9]{64}$/i.test(value.trim()) ? value.trim().toLowerCase() : null;
  }

  async save(hash: string): Promise<void> {
    await mkdir(dirname(this.path), { recursive: true, mode: 0o700 });
    const temporary = `${this.path}.tmp`;
    await writeFile(temporary, `${hash}\n`, { mode: 0o600 });
    await chmod(temporary, 0o600);
    await rename(temporary, this.path);
    await chmod(this.path, 0o600);
  }

  async delete(): Promise<void> {
    await rm(this.path, { force: true });
  }
}
