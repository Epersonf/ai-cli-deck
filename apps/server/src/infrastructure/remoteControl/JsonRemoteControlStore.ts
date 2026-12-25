import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { RemoteControlStore } from '../../domain/remoteControl.js';

export class JsonRemoteControlStore implements RemoteControlStore {
  constructor(private readonly file: string) {}

  async load(): Promise<string[]> {
    try {
      const data: unknown = JSON.parse(await readFile(this.file, 'utf8'));
      return Array.isArray(data) ? data.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  }

  async save(ids: string[]): Promise<void> {
    await mkdir(dirname(this.file), { recursive: true });
    await writeFile(this.file, JSON.stringify(ids));
  }
}
