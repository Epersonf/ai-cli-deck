import { createHash } from 'node:crypto';
import type { MemoryEntry, MemoryScope } from '@deck/shared';
import type { MemoryService } from './MemoryService.js';
import type { MemoryEmbeddingPort } from './MemoryEmbeddingPort.js';
import type { MemoryVectorRow, MemoryVectorStorePort } from './MemoryVectorStorePort.js';
import { MemoryTextChunks } from './MemoryTextChunks.js';

export interface RelatedMemory {
  entry: MemoryEntry;
  relation: 'semantic' | 'linked';
}
const MAX_DISTANCE = 0.55;

/** Retrieves task-relevant notes from local Markdown and LanceDB, scoped to global plus one profile. */
export class MemoryRagService {
  private readonly chunks = new MemoryTextChunks();
  private readonly inFlight = new Map<string, Promise<void>>();
  constructor(
    private readonly memory: MemoryService,
    private readonly vectors: MemoryVectorStorePort,
    private readonly embedder: MemoryEmbeddingPort,
  ) {}

  async context(profileId: string, query: string): Promise<string> {
    await Promise.all([this.sync('global'), this.sync(`profile:${profileId}`)]);
    if (this.visible(profileId).length === 0) return '';
    const vector = await this.embedder.query(query);
    const hits = await this.vectors.search(vector, profileId, 8);
    const entries = this.visible(profileId);
    const selected = new Map<string, MemoryEntry>();
    for (const hit of hits) {
      if (hit.distance > MAX_DISTANCE) continue;
      const entry = entries.find((item) => item.id === hit.noteId);
      if (entry && !selected.has(entry.id)) selected.set(entry.id, entry);
    }
    for (const entry of [...selected.values()])
      for (const id of this.links(entry.body)) {
        const linked = entries.find((item) => item.id === id);
        if (linked) selected.set(linked.id, linked);
      }
    return [...selected.values()]
      .map((entry) => `## ${entry.title}\n${entry.body}`)
      .join('\n\n')
      .slice(0, 8000);
  }

  async related(noteId: string, profileId: string): Promise<RelatedMemory[]> {
    const entries = this.visible(profileId);
    const source = entries.find((entry) => entry.id === noteId);
    if (!source) return [];
    await Promise.all([this.sync('global'), this.sync(`profile:${profileId}`)]);
    const related = new Map<string, RelatedMemory>();
    for (const id of this.links(source.body)) this.add(related, entries, id, 'linked');
    for (const entry of entries.filter((item) => this.links(item.body).includes(noteId)))
      this.add(related, entries, entry.id, 'linked');
    const vector = await this.embedder.query(`${source.title}\n${source.body}`);
    const hits = await this.vectors.search(vector, profileId, 12);
    for (const hit of hits)
      if (hit.noteId !== noteId && hit.distance <= MAX_DISTANCE)
        this.add(related, entries, hit.noteId, 'semantic');
    return [...related.values()];
  }

  private visible(profileId: string): MemoryEntry[] {
    return [
      ...this.memory.tree('global').entries,
      ...this.memory.tree('profile', profileId).entries,
    ].filter((entry) => entry.enabled);
  }

  private links(body: string): string[] {
    return [...body.matchAll(/\[\[([a-zA-Z0-9_-]+)\]\]/g)].map((match) => match[1] ?? '');
  }
  private add(
    out: Map<string, RelatedMemory>,
    entries: MemoryEntry[],
    id: string,
    relation: RelatedMemory['relation'],
  ): void {
    const entry = entries.find((item) => item.id === id);
    if (entry) out.set(id, { entry, relation });
  }

  private async sync(key: string): Promise<void> {
    const active = this.inFlight.get(key);
    if (active) return active;
    const job = this.index(key).finally(() => this.inFlight.delete(key));
    this.inFlight.set(key, job);
    return job;
  }

  private async index(key: string): Promise<void> {
    const profileId = key === 'global' ? '' : key.slice('profile:'.length);
    const scope: MemoryScope = key === 'global' ? 'global' : 'profile';
    const entries = this.memory
      .tree(scope, profileId || null)
      .entries.filter((entry) => entry.enabled);
    const fingerprint = createHash('sha256').update(JSON.stringify(entries)).digest('hex');
    if ((await this.vectors.fingerprint(key)) === fingerprint) return;
    const passages = entries.flatMap((entry) =>
      this.chunks.split(entry.title, entry.body).map((text) => ({ entry, text })),
    );
    const vectors = await this.embedder.passages(passages.map((item) => item.text));
    const rows: MemoryVectorRow[] = passages.map((item, index) => ({
      id: `${key}:${item.entry.id}:${index}`,
      kind: 'chunk',
      scopeKey: key,
      scope,
      profileId,
      noteId: item.entry.id,
      title: item.entry.title,
      text: item.text,
      chunk: index,
      fingerprint,
      vector: vectors[index] ?? [],
    }));
    rows.push({
      id: `state:${key}`,
      kind: 'state',
      scopeKey: key,
      scope,
      profileId,
      noteId: '',
      title: '',
      text: '',
      chunk: 0,
      fingerprint,
      vector: Array<number>(384).fill(0),
    });
    await this.vectors.replace(key, rows);
  }
}
