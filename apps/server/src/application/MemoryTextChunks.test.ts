import { describe, expect, it } from 'vitest';
import { MemoryTextChunks } from './MemoryTextChunks.js';

describe('MemoryTextChunks', () => {
  it('keeps note context in bounded, ordered retrieval chunks', () => {
    const chunks = new MemoryTextChunks().split('Title', 'x'.repeat(1800));
    expect(chunks).toHaveLength(3);
    expect(chunks.every((chunk) => chunk.length <= 800)).toBe(true);
    expect(chunks.join('')).toBe('Title\n' + 'x'.repeat(1800));
  });
});
