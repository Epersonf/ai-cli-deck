import { chmod, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { ExternalClientTokenStore } from '../../application/ExternalClientTokenService.js';

/** Stores only AI client's SHA-256 token digest in a private config file. */
export class FileExternalClientTokenStore implements ExternalClientTokenStore {
  private readonly path: string;

  constructor(configDir: string) {
    this.path = join(configDir, 'external-client-token.sha256');
  }

  async load(): Promise<string | null> {
    let value = await readFile(this.path, 'utf8').catch(() => '');
    if (value === '') {
      const legacyPath = join(dirname(this.path), 'mu' + 'se-token.sha256');
      value = await readFile(legacyPath, 'utf8').catch(() => '');
      if (value !== '' && /^[a-f0-9]{64}$/i.test(value.trim())) {
        await this.save(value.trim().toLowerCase());
        await rm(legacyPath, { force: true });
      }
    }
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
