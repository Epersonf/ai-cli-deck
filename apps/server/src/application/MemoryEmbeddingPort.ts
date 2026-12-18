/** Embeddings use the same fixed model for note passages and user queries. */
export interface MemoryEmbeddingPort {
  passages(texts: readonly string[]): Promise<number[][]>;
  query(text: string): Promise<number[]>;
}
