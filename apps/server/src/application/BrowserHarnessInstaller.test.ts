import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { BrowserHarnessInstaller } from './BrowserHarnessInstaller.js';

const dirs: string[] = [];
afterEach(() => dirs.splice(0).forEach((dir) => rmSync(dir, { recursive: true, force: true })));

function fixture(platform: NodeJS.Platform = 'linux') {
  const dir = mkdtempSync(join(tmpdir(), 'browser-harness-'));
  dirs.push(dir);
  const home = join(dir, 'agent-tools', 'browser-harness');
  const calls: { command: string; args: string[] }[] = [];
  const installer = new BrowserHarnessInstaller({
    home,
    platform,
    run: async (command, args) => {
      calls.push({ command, args });
      if (args.includes('pip')) {
        const bin = join(home, platform === 'win32' ? 'Scripts' : 'bin');
        mkdirSync(bin, { recursive: true });
        writeFileSync(join(bin, platform === 'win32' ? 'browser-use.exe' : 'browser-use'), '');
      }
      return '';
    },
  });
  return { installer, calls };
}

describe('Browser Harness installer', () => {
  it('installs Browser Use CLI into an isolated venv', async () => {
    const { installer, calls } = fixture();
    await installer.install();
    expect(installer.ready).toBe(true);
    expect(calls.map(({ args }) => args)).toEqual([
      ['-m', 'venv', '--clear', installer.home],
      ['-m', 'pip', 'install', '--disable-pip-version-check', '--no-input', 'browser-use==1.0.12'],
      ['install'],
    ]);
  });

  it('keeps the install path correct on Windows', async () => {
    const { installer } = fixture('win32');
    expect(installer.binDir).toContain('Scripts');
    await installer.install();
    expect(installer.ready).toBe(true);
  });

  it('reports the failure without marking the CLI ready', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'browser-harness-fail-'));
    dirs.push(dir);
    const installer = new BrowserHarnessInstaller({
      home: join(dir, 'venv'),
      run: async () => { throw new Error('package unavailable'); },
    });
    await expect(installer.install()).rejects.toMatchObject({
      kind: 'unavailable',
      message: 'Could not install Browser Harness: package unavailable',
    });
    expect(installer.ready).toBe(false);
  });

  it('falls back to pip Playwright and headless Chromium when uvx is absent', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'browser-harness-fallback-'));
    dirs.push(dir);
    const home = join(dir, 'venv');
    const calls: string[][] = [];
    const installer = new BrowserHarnessInstaller({
      home,
      run: async (command, args) => {
        calls.push([command, ...args]);
        if (args[0] === 'install') throw new Error('uvx not found');
        if (args.some((arg) => arg.startsWith('browser-use=='))) {
          mkdirSync(join(home, 'bin'), { recursive: true });
          writeFileSync(join(home, 'bin', 'browser-use'), '');
        }
        return '';
      },
    });
    await installer.install();
    expect(installer.ready).toBe(true);
    expect(calls.slice(-2).map((call) => call.slice(1))).toEqual([
      ['-m', 'pip', 'install', '--disable-pip-version-check', '--no-input', 'playwright==1.66.1'],
      ['-m', 'playwright', 'install', 'chromium'],
    ]);
  });
});

describe('Browser Harness install progress', () => {
  it('reports the steps and ends at 100', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'browser-harness-'));
    dirs.push(dir);
    const home = join(dir, 'agent-tools', 'browser-harness');
    const steps: string[] = [];
    const installer = new BrowserHarnessInstaller({
      home,
      run: async (_command, args, _env, _timeout, onLine) => {
        steps.push(installer.progress.snapshot()?.step ?? '');
        onLine?.(`output of ${args[0]}`);
        if (args.includes('pip')) {
          mkdirSync(join(home, 'bin'), { recursive: true });
          writeFileSync(join(home, 'bin', 'browser-use'), '');
        }
        return '';
      },
    });
    await installer.install();
    expect(steps).toEqual(['venv', 'pip', 'browser']);
    expect(installer.progress.snapshot()).toMatchObject({ state: 'done', percent: 100 });
    expect(installer.progress.snapshot()?.lines).toContain('output of install');
  });
});
