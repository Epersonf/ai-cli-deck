import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { unavailable } from '../domain/errors.js';
import { InstallProgressTracker } from './InstallProgressTracker.js';

const INSTALL_TIMEOUT_MS = 20 * 60_000;

export interface BrowserHarnessDeps {
  home: string;
  run(
    command: string,
    args: string[],
    env: Record<string, string>,
    timeoutMs: number,
    onLine?: (line: string) => void,
  ): Promise<string>;
  platform?: NodeJS.Platform;
}

/** Installs Browser Use and its platform-specific headless Chromium in an isolated Python environment. */
export class BrowserHarnessInstaller {
  private pending: Promise<void> | null = null;
  readonly progress = new InstallProgressTracker();

  constructor(private readonly deps: BrowserHarnessDeps) {}

  get home(): string {
    return this.deps.home;
  }

  private get windows(): boolean {
    return (this.deps.platform ?? process.platform) === 'win32';
  }

  get binDir(): string {
    return join(this.deps.home, this.windows ? 'Scripts' : 'bin');
  }

  private get cli(): string {
    return join(this.binDir, this.windows ? 'browser-use.exe' : 'browser-use');
  }

  get ready(): boolean {
    return existsSync(this.cli);
  }

  install(): Promise<void> {
    if (this.ready) return Promise.resolve();
    this.pending ??= this.build().finally(() => (this.pending = null));
    return this.pending;
  }

  private async build(): Promise<void> {
    const env = Object.fromEntries(
      Object.entries(process.env).filter((entry): entry is [string, string] => entry[1] !== undefined),
    );
    const onLine = (line: string) => this.progress.line(line);
    this.progress.start([
      { step: 'venv', weight: 5 },
      { step: 'pip', weight: 35 },
      { step: 'browser', weight: 60 },
    ]);
    try {
      await mkdir(dirname(this.deps.home), { recursive: true });
      await this.deps.run(
        this.windows ? 'python' : 'python3',
        ['-m', 'venv', '--clear', this.deps.home],
        env,
        INSTALL_TIMEOUT_MS,
        onLine,
      );
      this.progress.begin(1);
      const cli = this.cli;
      await this.deps.run(
        join(this.binDir, this.windows ? 'python.exe' : 'python'),
        ['-m', 'pip', 'install', '--disable-pip-version-check', '--no-input', 'browser-use'],
        env,
        INSTALL_TIMEOUT_MS,
        onLine,
      );
      this.progress.begin(2);
      await this.deps.run(cli, ['install'], env, INSTALL_TIMEOUT_MS, onLine);
      this.progress.done();
    } catch (error) {
      this.progress.fail();
      const detail = error instanceof Error ? error.message : String(error);
      throw unavailable(`Could not install Browser Harness: ${detail}`);
    }
  }
}
