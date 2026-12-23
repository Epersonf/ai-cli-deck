import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { AgentGrant } from '../../domain/agents/AgentGrant.js';
import type { GrantStore } from '../../domain/agents/GrantStore.js';

/** Approved agents in one file readable only by the server's user, outside every workspace. */
export class JsonGrantStore implements GrantStore {
  constructor(private readonly path: string) {}

  async load(): Promise<AgentGrant[]> {
    try {
      const parsed: unknown = JSON.parse(await readFile(this.path, 'utf8'));
      return Array.isArray(parsed) ? (parsed as AgentGrant[]) : [];
    } catch { return []; }
  }

  async save(grants: AgentGrant[]): Promise<void> {
    await mkdir(dirname(this.path), { recursive: true });
    const temporary = `${this.path}.${randomUUID()}.tmp`;
    await writeFile(temporary, `${JSON.stringify(grants, null, 2)}\n`, { mode: 0o600 });
    await rename(temporary, this.path);
  }
}
