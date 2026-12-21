import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { unavailable } from '../domain/errors.js';
import { InstallProgressTracker } from './InstallProgressTracker.js';

export const VENV_TIMEOUT_MS = 5 * 60_000;
export const PIP_TIMEOUT_MS = 20 * 60_000;

export interface GraphifyDeps {
  home: string;
  source: string;
  run(
    command: string,
    args: string[],
    env: Record<string, string>,
    timeoutMs: number,
    onLine?: (line: string) => void,
  ): Promise<string>;
  platform?: NodeJS.Platform;
}

/** Installs the Graphify CLI into its own Python virtual environment. */
export class GraphifyInstaller {
  private pending: Promise<void> | null = null;
  readonly progress = new InstallProgressTracker();

  constructor(private readonly deps: GraphifyDeps) {}

  private get windows(): boolean {
    return (this.deps.platform ?? process.platform) === 'win32';
  }

  get binDir(): string {
    return join(this.deps.home, this.windows ? 'Scripts' : 'bin');
  }

  get ready(): boolean {
    return existsSync(join(this.binDir, this.windows ? 'graphify.exe' : 'graphify'));
  }

  /** Callers that arrive while an install is running wait for it instead of starting another. */
  install(): Promise<void> {
    if (this.ready) return Promise.resolve();
    this.pending ??= this.build().finally(() => (this.pending = null));
    return this.pending;
  }

  private async build(): Promise<void> {
    const env = Object.fromEntries(
      Object.entries(process.env).filter((entry): entry is [string, string] => entry[1] !== undefined),
    );
    const python = join(this.binDir, this.windows ? 'python.exe' : 'python');
    const onLine = (line: string) => this.progress.line(line);
    this.progress.start([
      { step: 'venv', weight: 10 },
      { step: 'pip', weight: 90 },
    ]);
    try {
      await mkdir(dirname(this.deps.home), { recursive: true });
      // --clear: an earlier attempt may have left a half-made environment (no pip) behind.
      await this.deps.run(
        this.windows ? 'python' : 'python3',
        ['-m', 'venv', '--clear', this.deps.home],
        env,
        VENV_TIMEOUT_MS,
        onLine,
      );
      this.progress.begin(1);
      await this.deps.run(
        python,
        ['-m', 'pip', 'install', '--disable-pip-version-check', '--no-input', this.deps.source],
        env,
        PIP_TIMEOUT_MS,
        onLine,
      );
      this.progress.done();
    } catch (error) {
      this.progress.fail();
      const detail = error instanceof Error ? error.message : String(error);
      throw unavailable(`Could not install Graphify: ${detail}`);
    }
  }
}
