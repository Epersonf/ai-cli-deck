import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { TokenSavingStateSchema, type TokenSavingState } from '@deck/shared';

/** Persists the one global token-saving preference as validated JSON. */
export class JsonTokenSavingStore {
  private queue: Promise<unknown> = Promise.resolve();

  constructor(private readonly path: string) {}

  async load(): Promise<TokenSavingState> {
    try {
      return TokenSavingStateSchema.parse(JSON.parse(await readFile(this.path, 'utf8')));
    } catch {
      return { enabled: false };
    }
  }

  /** Writes share one temporary file, so they run one after the other. */
  save(state: TokenSavingState): Promise<void> {
    const written = this.queue.then(() => this.write(state));
    this.queue = written.catch(() => undefined);
    return written;
  }

  private async write(state: TokenSavingState): Promise<void> {
    await mkdir(dirname(this.path), { recursive: true });
    const temporary = `${this.path}.tmp`;
    await writeFile(temporary, JSON.stringify(TokenSavingStateSchema.parse(state)), { mode: 0o600 });
    await rename(temporary, this.path);
  }
}
