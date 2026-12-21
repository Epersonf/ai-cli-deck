import { lstat, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Expires only old image-paste files owned by Deck; leaves general /tmp and model caches alone. */
export class TemporaryFileCleaner {
  private timer: NodeJS.Timeout | null = null;

  start(): void {
    void this.clean();
    this.timer = setInterval(() => void this.clean(), DAY_MS);
    this.timer.unref();
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  private async clean(): Promise<void> {
    const cutoff = Date.now() - MAX_AGE_MS;
    const temp = tmpdir();
    const leftovers = await readdir(temp).catch(() => []);
    for (const name of leftovers) {
      if (!/^deck-(?:voice-[a-f0-9-]+\.wav|plugin-export-[a-z0-9-]+|codex-schema-[a-z0-9-]+)$/i.test(name))
        continue;
      const path = join(temp, name);
      const info = await lstat(path).catch(() => null);
      if (info && info.mtimeMs < cutoff)
        await rm(path, { recursive: info.isDirectory(), force: true }).catch(() => undefined);
    }

    const root = join(temp, 'deck-paste');
    const sessions = await readdir(root, { withFileTypes: true }).catch(() => []);
    for (const session of sessions) {
      if (!session.isDirectory()) continue;
      const folder = join(root, session.name);
      const names = await readdir(folder).catch(() => []);
      for (const name of names) {
        if (!/^paste-[0-9]+\.[a-z0-9]{1,5}$/i.test(name)) continue;
        const path = join(folder, name);
        const info = await lstat(path).catch(() => null);
        if (info?.isFile() && info.mtimeMs < cutoff) await rm(path, { force: true }).catch(() => undefined);
      }
    }
  }
}
