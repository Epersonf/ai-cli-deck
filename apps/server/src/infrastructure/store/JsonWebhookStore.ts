import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { WebhookSettingsSchema, type WebhookSettings } from '@deck/shared';

/** Keeps the webhook settings in a file only its owner can read (it holds the signing secret). */
export class JsonWebhookStore {
  private queue: Promise<unknown> = Promise.resolve();

  constructor(private readonly path: string) {}

  async load(): Promise<WebhookSettings> {
    try {
      return WebhookSettingsSchema.parse(JSON.parse(await readFile(this.path, 'utf8')));
    } catch {
      return WebhookSettingsSchema.parse({});
    }
  }

  /** Writes share one temporary file, so they run one after the other. */
  save(settings: WebhookSettings): Promise<void> {
    const written = this.queue.then(() => this.write(settings));
    this.queue = written.catch(() => undefined);
    return written;
  }

  private async write(settings: WebhookSettings): Promise<void> {
    await mkdir(dirname(this.path), { recursive: true });
    const temporary = `${this.path}.tmp`;
    await writeFile(temporary, JSON.stringify(WebhookSettingsSchema.parse(settings)), {
      mode: 0o600,
    });
    await rename(temporary, this.path);
  }
}
