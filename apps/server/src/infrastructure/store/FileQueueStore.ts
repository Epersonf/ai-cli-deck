import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { QueuedMessageSchema, type QueuedMessage } from '@deck/shared';
import { z } from 'zod';
import type { QueueStore } from '../../application/QueueStore.js';

const FileSchema = z.array(QueuedMessageSchema);

/** One owner-only JSON file per chat holding the messages typed while the agent was answering. */
export class FileQueueStore implements QueueStore {
  constructor(private readonly dir: string) {}

  private path(id: string): string {
    return join(this.dir, `${createHash('sha256').update(id).digest('hex')}.json`);
  }

  read(id: string): QueuedMessage[] {
    try {
      return FileSchema.parse(JSON.parse(readFileSync(this.path(id), 'utf8')));
    } catch {
      return [];
    }
  }

  write(id: string, items: readonly QueuedMessage[]): void {
    if (items.length === 0) return this.remove(id);
    mkdirSync(this.dir, { recursive: true, mode: 0o700 });
    const path = this.path(id);
    const tmp = `${path}.${randomUUID()}.tmp`;
    try {
      writeFileSync(tmp, JSON.stringify(items), { mode: 0o600 });
      renameSync(tmp, path);
    } finally {
      rmSync(tmp, { force: true });
    }
  }

  remove(id: string): void {
    rmSync(this.path(id), { force: true });
  }
}
