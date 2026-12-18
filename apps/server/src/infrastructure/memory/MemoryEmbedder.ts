import { spawn, type ChildProcessByStdio } from 'node:child_process';
import type { Readable, Writable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import type { MemoryEmbeddingPort } from '../../application/MemoryEmbeddingPort.js';

const RESPONSE = z.discriminatedUnion('ok', [
  z.object({ id: z.number(), ok: z.literal(true), vectors: z.array(z.array(z.number())) }),
  z.object({ id: z.number(), ok: z.literal(false), error: z.string() }),
]);
const IDLE_MS = 60_000;

/** Runs the multilingual model in a short-lived child so ONNX memory leaves the server after idle time. */
export class MemoryEmbedder implements MemoryEmbeddingPort {
  private child: ChildProcessByStdio<Writable, Readable, null> | null = null;
  private sequence = 0;
  private buffer = '';
  private idle: NodeJS.Timeout | null = null;
  private readonly pending = new Map<
    number,
    { resolve(vectors: number[][]): void; reject(error: Error): void }
  >();

  constructor(private readonly modelDir: string) {}

  passages(texts: readonly string[]): Promise<number[][]> {
    return this.requestBatches('passage', texts);
  }

  async query(text: string): Promise<number[]> {
    return (await this.request('query', [text]))[0] ?? [];
  }

  async close(): Promise<void> {
    if (this.idle) clearTimeout(this.idle);
    this.idle = null;
    const child = this.child;
    this.child = null;
    if (child && child.exitCode === null) child.kill('SIGTERM');
    this.rejectPending(new Error('Memory embedder closed'));
  }

  private request(kind: 'query' | 'passage', texts: readonly string[]): Promise<number[][]> {
    if (texts.length === 0) return Promise.resolve([]);
    const child = this.start();
    if (this.idle) clearTimeout(this.idle);
    const id = ++this.sequence;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      child.stdin.write(`${JSON.stringify({ id, kind, texts })}\n`, (error) => {
        if (!error) return;
        this.pending.delete(id);
        reject(error);
      });
    });
  }

  private async requestBatches(kind: 'passage', texts: readonly string[]): Promise<number[][]> {
    const vectors: number[][] = [];
    for (let offset = 0; offset < texts.length; offset += 128)
      vectors.push(...(await this.request(kind, texts.slice(offset, offset + 128))));
    return vectors;
  }

  private start(): ChildProcessByStdio<Writable, Readable, null> {
    if (this.child) return this.child;
    const worker = fileURLToPath(new URL('./embeddingWorker.ts', import.meta.url));
    const child = spawn(process.execPath, [...process.execArgv, worker], {
      env: { ...process.env, DECK_MEMORY_MODEL_DIR: this.modelDir },
      stdio: ['pipe', 'pipe', 'ignore'],
    });
    this.child = child;
    child.stdout.on('data', (chunk: Buffer) => this.receive(chunk.toString()));
    child.on('error', (error) => this.fail(error));
    child.on('exit', (code) => {
      process.off('exit', stopWorker);
      if (this.child === child) this.child = null;
      this.fail(new Error(`Memory embedder exited (${code ?? 'signal'})`));
    });
    const stopWorker = (): void => {
      child.kill('SIGTERM');
    };
    process.once('exit', stopWorker);
    return child;
  }

  private receive(chunk: string): void {
    this.buffer += chunk;
    const lines = this.buffer.split('\n');
    this.buffer = lines.pop() ?? '';
    for (const line of lines) {
      let raw: unknown;
      try {
        raw = JSON.parse(line);
      } catch {
        continue;
      }
      const result = RESPONSE.safeParse(raw);
      if (!result.success) continue;
      const pending = this.pending.get(result.data.id);
      if (!pending) continue;
      this.pending.delete(result.data.id);
      if (result.data.ok) pending.resolve(result.data.vectors);
      else pending.reject(new Error(result.data.error));
      this.scheduleShutdown();
    }
  }

  private scheduleShutdown(): void {
    if (this.idle) clearTimeout(this.idle);
    this.idle = setTimeout(() => void this.close(), IDLE_MS);
    this.idle.unref();
  }

  private fail(error: Error): void {
    this.child = null;
    this.rejectPending(error);
  }

  private rejectPending(error: Error): void {
    for (const pending of this.pending.values()) pending.reject(error);
    this.pending.clear();
  }
}
