import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { AgentToolsSettingsSchema, type AgentToolsSettings } from '@deck/shared';

/** Stores which optional skills are enabled globally. */
export class JsonAgentToolsStore {
  constructor(private readonly path: string) {}

  async load(): Promise<AgentToolsSettings> {
    try {
      return AgentToolsSettingsSchema.parse(JSON.parse(await readFile(this.path, 'utf8')));
    } catch {
      return { caveman: false, graphify: false };
    }
  }

  async save(settings: AgentToolsSettings): Promise<void> {
    await mkdir(dirname(this.path), { recursive: true });
    const temporary = `${this.path}.tmp`;
    await writeFile(temporary, JSON.stringify(AgentToolsSettingsSchema.parse(settings)), { mode: 0o600 });
    await rename(temporary, this.path);
  }
}
