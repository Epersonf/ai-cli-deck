import { env, pipeline, type FeatureExtractionPipeline } from '@huggingface/transformers';
import { createInterface } from 'node:readline';
import { z } from 'zod';

const REQUEST = z.object({
  id: z.number().int(),
  kind: z.enum(['query', 'passage']),
  texts: z.array(z.string().min(1)).min(1).max(128),
});
const VECTOR_SIZE = 384;

/** Owns the ONNX model in a disposable process and speaks newline-delimited JSON over stdio. */
class EmbeddingWorker {
  private model: FeatureExtractionPipeline | null = null;
  private queue: Promise<void> = Promise.resolve();

  constructor() {
    env.cacheDir = process.env['DECK_MEMORY_MODEL_DIR'] ?? '/tmp/deck-memory-model';
    createInterface({ input: process.stdin }).on('line', (line) => {
      this.queue = this.queue.then(() => this.handle(line)).catch(() => undefined);
    });
  }

  private async handle(line: string): Promise<void> {
    let raw: unknown;
    try { raw = JSON.parse(line); } catch { return; }
    const request = REQUEST.safeParse(raw);
    if (!request.success) return;
    try {
      this.model ??= await pipeline('feature-extraction', 'Xenova/multilingual-e5-small', { dtype: 'q8' });
      const input = request.data.texts.map((text) => `${request.data.kind}: ${text}`);
      const output = await this.model(input, { pooling: 'mean', normalize: true });
      if (output.dims.length !== 2 || output.dims[1] !== VECTOR_SIZE) {
        output.dispose();
        throw new Error('Unexpected memory embedding dimensions');
      }
      const values = Array.from(output.data, Number);
      const vectors = Array.from({ length: output.dims[0] ?? 0 }, (_, row) =>
        values.slice(row * VECTOR_SIZE, (row + 1) * VECTOR_SIZE),
      );
      output.dispose();
      this.write({ id: request.data.id, ok: true, vectors });
    } catch (error) {
      this.write({ id: request.data.id, ok: false, error: error instanceof Error ? error.message : String(error) });
    }
  }

  private write(message: { id: number; ok: true; vectors: number[][] } | { id: number; ok: false; error: string }): void {
    process.stdout.write(`${JSON.stringify(message)}\n`);
  }
}

new EmbeddingWorker();
