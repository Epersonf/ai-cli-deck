import { open } from 'node:fs/promises';

const MAX_LOG_BYTES = 128 * 1024;

async function readRecent(path: string): Promise<string> {
  let file;
  try { file = await open(path, 'r'); } catch { return ''; }
  try {
    const size = (await file.stat()).size;
    const length = Math.min(size, MAX_LOG_BYTES);
    const buffer = Buffer.alloc(length);
    await file.read(buffer, 0, length, Math.max(0, size - length));
    return buffer.toString('utf8');
  } catch { return ''; }
  finally { await file.close(); }
}

export interface ExternalRuntimeEvent {
  at: string;
  component: string;
  cause: string;
}

/** Reads bounded, token-free restart causes written by the Android supervisor and the tsnet helper. */
export class ExternalRuntimeEvents {
  constructor(private readonly files: readonly string[]) {}

  async list(): Promise<ExternalRuntimeEvent[]> {
    const batches = await Promise.all(this.files.map(readRecent));
    const events: ExternalRuntimeEvent[] = [];
    for (const text of batches) {
      for (const line of text.split('\n').slice(-100)) {
        try {
          const value = JSON.parse(line) as Partial<ExternalRuntimeEvent>;
          if (typeof value.at === 'string' && typeof value.component === 'string' && typeof value.cause === 'string') {
            events.push({ at: value.at, component: value.component, cause: value.cause.slice(0, 1000) });
          }
        } catch { /* A partial final line is ignored. */ }
      }
    }
    return events.sort((a, b) => Date.parse(a.at) - Date.parse(b.at)).slice(-100);
  }
}
