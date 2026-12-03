import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { z } from 'zod';
import type { ModelState, ModelStore } from '../../application/ModelBook.js';

const FileSchema = z.object({
  defaults: z.record(z.string(), z.string()).default({}),
  effective: z.record(z.string(), z.string()).default({}),
  modes: z.record(z.string(), z.string()).default({}),
  efforts: z.record(z.string(), z.string()).default({}),
});

/** The default and last-answering model of each provider, in one small JSON file. */
export class JsonModelStore implements ModelStore {
  constructor(private readonly path: string) {}

  async load(): Promise<ModelState> {
    try {
      return FileSchema.parse(JSON.parse(readFileSync(this.path, 'utf8')));
    } catch {
      return { defaults: {}, effective: {}, modes: {}, efforts: {} };
    }
  }

  save(state: ModelState): Promise<void> {
    try {
      mkdirSync(dirname(this.path), { recursive: true });
      const tmp = `${this.path}.tmp`;
      writeFileSync(tmp, JSON.stringify(state, null, 2));
      renameSync(tmp, this.path);
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  flush(): Promise<void> {
    return Promise.resolve();
  }
}
