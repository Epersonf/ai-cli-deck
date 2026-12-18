import type { MemoryScope } from '@deck/shared';

export interface MemoryVectorRow {
  id: string;
  kind: 'state' | 'chunk';
  scopeKey: string;
  scope: MemoryScope;
  profileId: string;
  noteId: string;
  title: string;
  text: string;
  chunk: number;
  fingerprint: string;
  vector: number[];
}

export interface MemoryVectorHit {
  noteId: string;
  title: string;
  text: string;
  distance: number;
}

/** Durable vector index, including scope fingerprints for restart-safe incremental updates. */
export interface MemoryVectorStorePort {
  fingerprint(scopeKey: string): Promise<string | null>;
  replace(scopeKey: string, rows: MemoryVectorRow[]): Promise<void>;
  search(vector: number[], profileId: string, limit: number): Promise<MemoryVectorHit[]>;
}
