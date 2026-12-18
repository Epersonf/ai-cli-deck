import { connect, type Connection, type Table } from '@lancedb/lancedb';
import { z } from 'zod';
import type {
  MemoryVectorHit,
  MemoryVectorRow,
  MemoryVectorStorePort,
} from '../../application/MemoryVectorStorePort.js';

const TABLE = 'deck_memory';
const VECTOR_SIZE = 384;
const HitSchema = z.object({
  noteId: z.string(),
  title: z.string(),
  text: z.string(),
  _distance: z.number().optional(),
});
const StateSchema = z.object({ fingerprint: z.string() });

/** Embedded LanceDB index for semantic memory retrieval and related-note lookup. */
export class LanceMemoryVectorStore implements MemoryVectorStorePort {
  private connection: Connection | null = null;
  private table: Table | null = null;

  constructor(private readonly path: string) {}

  async fingerprint(scopeKey: string): Promise<string | null> {
    const table = await this.open(false);
    if (!table) return null;
    const rows: unknown[] = await table
      .query()
      .where(this.scopeFilter(scopeKey, 'state'))
      .limit(1)
      .toArray();
    return StateSchema.safeParse(rows[0]).data?.fingerprint ?? null;
  }

  async replace(scopeKey: string, rows: MemoryVectorRow[]): Promise<void> {
    const table = await this.open(rows.length > 0);
    if (!table || rows.length === 0) return;
    const exists = (await this.connection?.tableNames())?.includes(TABLE) ?? false;
    if (exists) await table.delete(this.scopeFilter(scopeKey));
    await table.add(rows.map((row) => this.record(row)));
  }

  async search(vector: number[], profileId: string, limit: number): Promise<MemoryVectorHit[]> {
    if (vector.length !== VECTOR_SIZE) throw new Error('Memory embedding has the wrong dimensions');
    const table = await this.open(false);
    if (!table) return [];
    const filter = `kind = 'chunk' AND (scope = 'global' OR (scope = 'profile' AND profileId = '${this.escape(profileId)}'))`;
    const rows: unknown[] = await table
      .vectorSearch(vector)
      .distanceType('cosine')
      .where(filter)
      .limit(limit)
      .toArray();
    return rows.flatMap((row) => {
      const parsed = HitSchema.safeParse(row);
      return parsed.success
        ? [
            {
              noteId: parsed.data.noteId,
              title: parsed.data.title,
              text: parsed.data.text,
              distance: parsed.data._distance ?? 1,
            },
          ]
        : [];
    });
  }

  private async open(create: boolean): Promise<Table | null> {
    const connection = (this.connection ??= await connect(this.path));
    if (this.table) return this.table;
    const exists = (await connection.tableNames()).includes(TABLE);
    if (exists) return (this.table = await connection.openTable(TABLE));
    if (!create) return null;
    return (this.table = await connection.createTable(TABLE, [this.record(this.emptyState())]));
  }

  private emptyState(): MemoryVectorRow {
    return {
      id: 'init',
      kind: 'state',
      scopeKey: 'init',
      scope: 'global',
      profileId: '',
      noteId: '',
      title: '',
      text: '',
      chunk: 0,
      fingerprint: 'init',
      vector: Array<number>(VECTOR_SIZE).fill(0),
    };
  }

  private record(row: MemoryVectorRow): Record<string, unknown> {
    return {
      ...row,
      profileId: row.profileId ?? '',
      vector: row.vector.length === VECTOR_SIZE ? row.vector : Array<number>(VECTOR_SIZE).fill(0),
    };
  }

  private scopeFilter(scopeKey: string, kind?: string): string {
    const prefix = kind ? `kind = '${kind}' AND ` : '';
    return `${prefix}scopeKey = '${this.escape(scopeKey)}'`;
  }

  private escape(value: string): string {
    return value.replaceAll("'", "''");
  }
}
