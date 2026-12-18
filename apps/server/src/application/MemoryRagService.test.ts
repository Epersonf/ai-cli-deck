import { describe, expect, it } from 'vitest';
import { EventBus } from '../domain/events.js';
import { FakeMemoryStore, fakeMemory } from '../testing/memoryKit.js';
import type { MemoryEmbeddingPort } from './MemoryEmbeddingPort.js';
import type {
  MemoryVectorHit,
  MemoryVectorRow,
  MemoryVectorStorePort,
} from './MemoryVectorStorePort.js';
import { MemoryRagService } from './MemoryRagService.js';

class TestEmbedder implements MemoryEmbeddingPort {
  calls = 0;
  async passages(texts: readonly string[]): Promise<number[][]> {
    if (texts.length > 0) this.calls += 1;
    return texts.map((text) => this.vector(text));
  }
  async query(text: string): Promise<number[]> {
    this.calls += 1;
    return this.vector(text);
  }
  private vector(text: string): number[] {
    const lower = text.toLowerCase();
    return [
      lower.includes('portuguese') || lower.includes('português') ? 1 : 0,
      lower.includes('typescript') ? 1 : 0,
      ...Array<number>(382).fill(0),
    ];
  }
}

class TestVectorStore implements MemoryVectorStorePort {
  readonly rows: MemoryVectorRow[] = [];
  async fingerprint(key: string): Promise<string | null> {
    return (
      this.rows.find((row) => row.scopeKey === key && row.kind === 'state')?.fingerprint ?? null
    );
  }
  async replace(key: string, rows: MemoryVectorRow[]): Promise<void> {
    this.rows.splice(
      0,
      this.rows.length,
      ...this.rows.filter((row) => row.scopeKey !== key),
      ...rows,
    );
  }
  async search(vector: number[], profile: string, limit: number): Promise<MemoryVectorHit[]> {
    return this.rows
      .filter(
        (row) => row.kind === 'chunk' && (row.scope === 'global' || row.profileId === profile),
      )
      .map((row) => ({
        noteId: row.noteId,
        title: row.title,
        text: row.text,
        distance:
          1 - (vector[0] ?? 0) * (row.vector[0] ?? 0) - (vector[1] ?? 0) * (row.vector[1] ?? 0),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, limit);
  }
}

describe('MemoryRagService', () => {
  it('retrieves global and active-profile notes, expands Graphify wikilinks, and isolates other profiles', async () => {
    const memory = fakeMemory(new EventBus(), new FakeMemoryStore());
    const global = await memory.notes.create({
      scope: 'global',
      title: 'Language',
      body: 'Reply in Portuguese.',
    });
    const linked = await memory.notes.create({
      scope: 'profile',
      profileId: 'claude',
      title: 'Stack',
      body: 'Use TypeScript.',
    });
    await memory.notes.update(global.id, {
      body: `Reply in Portuguese. Related [[${linked.id}]].`,
    });
    await memory.notes.create({
      scope: 'profile',
      profileId: 'codex',
      title: 'Secret',
      body: 'Never expose this.',
    });
    await memory.notes.create({
      scope: 'profile',
      profileId: 'claude',
      title: 'Unrelated',
      body: 'A recipe for bread.',
    });
    const rag = new MemoryRagService(memory, new TestVectorStore(), new TestEmbedder());
    const context = await rag.context('claude', 'Please answer in Portuguese.');
    expect(context).toContain('Language');
    expect(context).toContain('Stack');
    expect(context).not.toContain('Secret');
    expect(context).not.toContain('Unrelated');
    expect((await rag.related(global.id, 'claude')).map((item) => item.entry.id)).toContain(
      linked.id,
    );
  });

  it('removes deleted notes from the vector index after a scope becomes empty', async () => {
    const vectors = new TestVectorStore();
    const memory = fakeMemory(new EventBus(), new FakeMemoryStore());
    const note = await memory.notes.create({
      scope: 'profile',
      profileId: 'claude',
      title: 'Temporary',
      body: 'typescript',
    });
    const rag = new MemoryRagService(memory, vectors, new TestEmbedder());
    await rag.context('claude', 'typescript');
    await memory.notes.delete(note.id);
    await rag.context('claude', 'typescript');
    expect(
      vectors.rows.filter((row) => row.scopeKey === 'profile:claude' && row.kind === 'chunk'),
    ).toEqual([]);
  });

  it('does not load the embedding model when memory has no enabled notes', async () => {
    const embedder = new TestEmbedder();
    const memory = fakeMemory(new EventBus(), new FakeMemoryStore());
    const rag = new MemoryRagService(memory, new TestVectorStore(), embedder);
    expect(await rag.context('claude', 'hello')).toBe('');
    expect(embedder.calls).toBe(0);
  });
});
