import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { unavailable } from '../domain/errors.js';
import { InstallProgressTracker } from './InstallProgressTracker.js';

const INSTALL_TIMEOUT_MS = 20 * 60_000;
const PLAYWRIGHT_VERSION = '1.66.1';
const BROWSER_USE_VERSION = '1.0.12';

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
    return existsSync(this.cli) && existsSync(join(this.deps.home, '.headless-ready'));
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
    env['PLAYWRIGHT_BROWSERS_PATH'] = join(this.deps.home, 'ms-playwright');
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
        ['-m', 'pip', 'install', '--disable-pip-version-check', '--no-input', `browser-use==${BROWSER_USE_VERSION}`],
        env,
        INSTALL_TIMEOUT_MS,
        onLine,
      );
      this.progress.begin(2);
      try {
        await this.deps.run(cli, ['install'], env, INSTALL_TIMEOUT_MS, onLine);
      } catch {
        const python = join(this.binDir, this.windows ? 'python.exe' : 'python');
        await this.deps.run(python, ['-m', 'pip', 'install', '--disable-pip-version-check', '--no-input', `playwright==${PLAYWRIGHT_VERSION}`], env, INSTALL_TIMEOUT_MS, onLine);
        await this.deps.run(python, ['-m', 'playwright', 'install', 'chromium'], env, INSTALL_TIMEOUT_MS, onLine);
      }
      await writeFile(join(this.deps.home, '.headless-ready'), '1\n', { mode: 0o600 });
      this.progress.done();
    } catch (error) {
      this.progress.fail();
      const detail = error instanceof Error ? error.message : String(error);
      throw unavailable(`Could not install Browser Harness: ${detail}`);
    }
  }

  async browse(url: string, action: 'read' | 'title', timeoutSec: number): Promise<{ title: string; url: string; text: string; truncated: boolean; durationMs: number }> {
    if (!this.ready) await this.install();
    const started = Date.now();
    const script = join(this.deps.home, 'external-browser.py');
    const source = [
      'import json, sys',
      'from playwright.sync_api import sync_playwright',
      'url, action = sys.argv[1], sys.argv[2]',
      'with sync_playwright() as p:',
      '    browser = p.chromium.launch(headless=True)',
      '    page = browser.new_page()',
      `    page.set_default_timeout(${timeoutSec * 1000})`,
      `    response = page.goto(url, wait_until="domcontentloaded", timeout=${timeoutSec * 1000})`,
      '    title = page.title()',
      `    text = page.locator("body").inner_text(timeout=${timeoutSec * 1000})[:20001] if action == "read" else ""`,
      '    print(json.dumps({"title": title, "url": page.url, "text": text}, ensure_ascii=False))',
      '    browser.close()',
    ].join('\n');
    await writeFile(script, source, { mode: 0o600 });
    const python = join(this.binDir, this.windows ? 'python.exe' : 'python');
    const env = Object.fromEntries(Object.entries(process.env).filter((entry): entry is [string, string] => entry[1] !== undefined));
    env['PLAYWRIGHT_BROWSERS_PATH'] ??= join(this.deps.home, 'ms-playwright');
    const output = await this.deps.run(python, [script, url, action], env, timeoutSec * 1000);
    const result = JSON.parse(output) as { title: string; url: string; text: string };
    const text = result.text.slice(0, 20_000);
    return { ...result, text, truncated: result.text.length > text.length, durationMs: Date.now() - started };
  }
}
