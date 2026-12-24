import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process';
import { createInterface } from 'node:readline';
import { killTree } from '../../../infrastructure/process/killTree.js';
import type { AgentSpec } from '../../../domain/agent.js';
import { codexConfigArgs } from './codexArgs.js';
import { resolveCodex } from './codexBin.js';
import { obj, type Json } from './codexJson.js';

const REQUEST_TIMEOUT_MS = 30_000;
const INITIALIZE_TIMEOUT_MS = 120_000;
type Pending = { resolve(value: Json): void; reject(error: Error): void; timer: NodeJS.Timeout };

export class CodexAppServerError extends Error {
  constructor(
    message: string,
    readonly code: number | null,
    readonly data: unknown,
  ) {
    super(message);
    this.name = 'CodexAppServerError';
  }
}

/** JSON-RPC stdio owner for one profile-scoped Codex app-server process. */
export class CodexAppServerProcess {
  private child: ChildProcessWithoutNullStreams | null = null;
  private starting: Promise<void> | null = null;
  private nextId = 0;
  private readonly pending = new Map<string, Pending>();
  private closed = false;
  private stderr = '';

  constructor(
    private readonly spec: AgentSpec,
    private readonly notification: (message: Json) => void,
    private readonly exited: (error: Error) => void,
    private readonly serverRequest?: (method: string, params: Json) => Promise<Json>,
  ) {}

  start(): Promise<void> {
    if (this.starting) return this.starting;
    const bin = resolveCodex(this.spec.env);
    const child = spawn(bin.command, [...bin.prefix, 'app-server', ...codexConfigArgs(this.spec)], {
      cwd: this.spec.cwd,
      env: this.spec.env,
      stdio: 'pipe',
    });
    this.child = child;
    createInterface({ input: child.stdout }).on('line', (line) => this.receive(line));
    child.stderr.on('data', (chunk: Buffer) => {
      this.stderr = (this.stderr + String(chunk)).slice(-2000);
    });
    child.on('error', (error) => this.fail(error));
    child.on('close', (code, signal) => {
      this.fail(new Error(this.stderr.trim() || `Codex app-server exited (${code ?? signal ?? 'unknown'})`));
    });
    child.stdin.on('error', (error) => this.fail(error));
    this.starting = this.request(
      'initialize',
      {
        clientInfo: { name: 'ai-cli-deck', title: 'AI CLI Deck', version: '1' },
        capabilities: { experimentalApi: true },
      },
      INITIALIZE_TIMEOUT_MS,
    )
      .then(() => this.notify({ method: 'initialized' }))
      .catch((error: unknown) => {
        this.fail(error instanceof Error ? error : new Error(String(error)));
        throw error;
      });
    return this.starting;
  }

  request(method: string, params: Json, timeoutMs = REQUEST_TIMEOUT_MS): Promise<Json> {
    const id = ++this.nextId;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.fail(new Error(`Codex app-server request timed out: ${method}`));
      }, timeoutMs);
      timer.unref();
      this.pending.set(String(id), { resolve, reject, timer });
      this.write({ id, method, params }).catch((error) => {
        const pending = this.pending.get(String(id));
        if (!pending) return;
        clearTimeout(pending.timer);
        this.pending.delete(String(id));
        pending.reject(error instanceof Error ? error : new Error(String(error)));
      });
    });
  }

  notify(message: Json): void {
    void this.write(message).catch((error) => this.fail(error));
  }

  close(): void {
    if (this.closed) return;
    this.closed = true;
    const child = this.child;
    this.child = null;
    child?.stdin.end();
    if (child && child.exitCode === null) killTree(child);
    this.rejectPending(new Error('Codex app-server closed'));
  }

  private async write(message: Json): Promise<void> {
    const child = this.child;
    if (!child || this.closed) throw new Error('Codex app-server is not running');
    await new Promise<void>((resolve, reject) => {
      child.stdin.write(`${JSON.stringify(message)}\n`, (error) => (error ? reject(error) : resolve()));
    });
  }

  private receive(line: string): void {
    let message: Json | null;
    try {
      message = obj(JSON.parse(line));
    } catch {
      return;
    }
    if (!message) return;
    const id = message['id'];
    const pending = id === undefined ? undefined : this.pending.get(String(id));
    if (pending) {
      clearTimeout(pending.timer);
      this.pending.delete(String(id));
      const error = obj(message['error']);
      if (error)
        pending.reject(
          new CodexAppServerError(
            String(error['message'] ?? 'Codex app-server request failed'),
            typeof error['code'] === 'number' ? error['code'] : null,
            error['data'],
          ),
        );
      else pending.resolve(obj(message['result']) ?? {});
      return;
    }
    if (id !== undefined && typeof message['method'] === 'string') {
      const method = message['method'];
      const params = obj(message['params']) ?? {};
      if (this.serverRequest) {
        void this.serverRequest(method, params).then(
          (result) => this.write({ id, result }),
          (error: unknown) => this.write({ id, error: { code: -32000, message: error instanceof Error ? error.message : String(error) } }),
        );
      } else void this.write({ id, error: { code: -32601, message: 'Request is not supported by AI CLI Deck' } });
      return;
    }
    this.notification(message);
  }

  private fail(error: Error): void {
    if (this.closed) return;
    this.closed = true;
    const child = this.child;
    this.child = null;
    if (child) killTree(child);
    this.rejectPending(error);
    this.exited(error);
  }

  private rejectPending(error: Error): void {
    for (const pending of this.pending.values()) {
      clearTimeout(pending.timer);
      pending.reject(error);
    }
    this.pending.clear();
  }
}
