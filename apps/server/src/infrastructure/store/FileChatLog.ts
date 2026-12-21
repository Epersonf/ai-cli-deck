import { appendFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { ChatEventSchema, type ChatEvent } from '@deck/shared';
import type { ChatLogPort } from '../../domain/ports.js';

const SAFE_ID = /^[A-Za-z0-9_-]{1,80}$/;

/** Each session's conversation as JSON lines: appended as it happens, tolerant of a half-written last line. */
export class FileChatLog implements ChatLogPort {
  private readonly operations = new Map<string, Promise<void>>();
  private readonly removed = new Set<string>();

  constructor(private readonly dir: string) {}

  private path(id: string): string {
    if (!SAFE_ID.test(id)) throw new Error('Unsafe session id');
    return join(this.dir, `${id}.jsonl`);
  }

  load(id: string): Promise<ChatEvent[]> {
    if (this.removed.has(id)) return Promise.resolve([]);
    return this.enqueue(id, async () => {
      const text = await readFile(this.path(id), 'utf8').catch(() => '');
      const events: ChatEvent[] = [];
      for (const line of text.split('\n')) {
        if (line.trim() === '') continue;
        try {
          const parsed = ChatEventSchema.safeParse(JSON.parse(line));
          if (parsed.success) events.push(parsed.data);
        } catch {
          // a line cut by a crash: skip it
        }
      }
      if (!events.some((event) => event.t === 'image' && event.data !== '')) return events;
      const stored = await this.storeImages(id, events);
      await writeFile(this.path(id), stored.map((event) => `${JSON.stringify(event)}\n`).join(''));
      return stored;
    });
  }

  append(id: string, events: readonly ChatEvent[]): Promise<void> {
    if (events.length === 0) return Promise.resolve();
    return this.enqueue(id, async () => {
      const stored = await this.storeImages(id, events);
      await mkdir(this.dir, { recursive: true });
      await appendFile(this.path(id), stored.map((e) => `${JSON.stringify(e)}\n`).join(''));
    });
  }

  replace(id: string, events: readonly ChatEvent[]): Promise<void> {
    return this.enqueue(id, async () => {
      const stored = await this.storeImages(id, events);
      await mkdir(this.dir, { recursive: true });
      await writeFile(this.path(id), stored.map((e) => `${JSON.stringify(e)}\n`).join(''));
      await this.pruneImages(id, events);
    });
  }

  async image(id: string, imageId: string): Promise<string | null> {
    if (this.removed.has(id)) return null;
    const file = this.imagePath(id, imageId);
    return readFile(file).then((data) => data.toString('base64')).catch(() => null);
  }

  async remove(id: string): Promise<void> {
    this.path(id);
    this.removed.add(id);
    const previous = this.operations.get(id) ?? Promise.resolve();
    const removal = previous.then(async () => {
      await rm(this.path(id), { force: true });
      await rm(this.imagePath(id, ''), { force: true, recursive: true });
    });
    this.track(id, removal);
    await removal;
  }

  private enqueue<T>(id: string, action: () => Promise<T>): Promise<T> {
    if (this.removed.has(id)) return Promise.reject(new Error(`Chat ${id} was removed`));
    const previous = this.operations.get(id) ?? Promise.resolve();
    const operation = previous.then(() => {
      if (this.removed.has(id)) throw new Error(`Chat ${id} was removed`);
      return action();
    });
    this.track(id, operation);
    return operation;
  }

  private track(id: string, operation: Promise<unknown>): void {
    const settled = operation.then(() => undefined, () => undefined);
    this.operations.set(id, settled);
    void settled.then(() => {
      if (this.operations.get(id) === settled) this.operations.delete(id);
    });
  }

  private async storeImages(id: string, events: readonly ChatEvent[]): Promise<ChatEvent[]> {
    const stored: ChatEvent[] = [];
    for (const event of events) {
      if (event.t !== 'image') {
        stored.push(event);
        continue;
      }
      if (event.data !== '') {
        const file = this.imagePath(id, event.id);
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, Buffer.from(event.data, 'base64'));
      }
      stored.push({ ...event, data: '' });
    }
    return stored;
  }

  private async pruneImages(id: string, events: readonly ChatEvent[]): Promise<void> {
    const keep = new Set(
      events.filter((event) => event.t === 'image').map((event) => `${this.imageKey(event.id)}.bin`),
    );
    const folder = this.imagePath(id, '');
    for (const file of await readdir(folder).catch(() => []))
      if (!keep.has(file)) await rm(join(folder, file), { force: true });
  }

  private imagePath(id: string, imageId: string): string {
    return join(this.imageFolder(id), imageId === '' ? '' : `${this.imageKey(imageId)}.bin`);
  }

  private imageFolder(id: string): string {
    const sessionKey = createHash('sha256').update(id).digest('hex');
    return join(this.dir, 'images', sessionKey);
  }

  private imageKey(id: string): string { return createHash('sha256').update(id).digest('hex'); }
}
