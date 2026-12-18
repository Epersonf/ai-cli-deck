/** Splits notes into bounded text passages while preserving every character and its order. */
export class MemoryTextChunks {
  private readonly limit = 800;

  split(title: string, body: string): string[] {
    const text = `${title}\n${body}`;
    const chunks: string[] = [];
    for (let offset = 0; offset < text.length; offset += this.limit) {
      let end = Math.min(offset + this.limit, text.length);
      if (end < text.length) {
        const boundary = text.lastIndexOf(' ', end);
        if (boundary > offset + this.limit / 2) end = boundary;
      }
      chunks.push(text.slice(offset, end));
      offset = end - this.limit;
    }
    return chunks;
  }
}
