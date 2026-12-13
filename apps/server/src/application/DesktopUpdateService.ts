import { existsSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import type { DesktopUpdate } from '@deck/shared';
import type { Runner } from '../infrastructure/machine/exec.js';
import { runDesktopUpdateCommand } from '../infrastructure/machine/runDesktopUpdateCommand.js';

type Launch = (file: string, args: string[], cwd: string) => void | Promise<void>;

/** Checks and starts a confirmed Windows desktop update. */
export class DesktopUpdateService {
  constructor(
    private readonly root: string,
    private readonly serverPid: number,
    private readonly platform: NodeJS.Platform,
    private readonly port: number,
    private readonly run: Runner = runDesktopUpdateCommand,
    private readonly launch: Launch = (file, args, cwd) =>
      new Promise((resolve, reject) => {
        const child = spawn(file, args, { cwd, detached: true, stdio: 'ignore', windowsHide: true });
        child.once('spawn', () => (child.unref(), resolve()));
        child.once('error', reject);
      }),
  ) {}

  async check(): Promise<DesktopUpdate> {
    if (this.platform !== 'win32') return this.disabled('unsupported');
    try {
      const gitRoot = await this.run('git', ['rev-parse', '--show-toplevel'], this.root);
      if (!this.isDeckRoot(gitRoot.trim())) return this.disabled('not-a-repository');
      const branch = (await this.run('git', ['branch', '--show-current'], this.root)).trim();
      if (branch !== 'main') return this.disabled('wrong-branch');
      await this.run('git', ['fetch', 'origin', 'main'], this.root);
      const current = (await this.run('git', ['rev-parse', 'HEAD'], this.root)).trim();
      const target = (await this.run('git', ['rev-parse', 'origin/main'], this.root)).trim();
      const commits = Number(
        await this.run('git', ['rev-list', '--count', 'HEAD..origin/main'], this.root),
      );
      const localCommits = Number(
        await this.run('git', ['rev-list', '--count', 'origin/main..HEAD'], this.root),
      );
      if (localCommits > 0)
        return {
          enabled: true,
          available: commits > 0,
          canUpdate: false,
          commits,
          current,
          target,
          reason: 'diverged',
        };
      const changes = await this.run(
        'git',
        ['status', '--porcelain', '--untracked-files=no'],
        this.root,
      );
      const skipped = await this.tryRun('git', [
        'rev-parse',
        '--verify',
        'refs/ai-cli-deck/skipped-update',
      ]);
      const available = commits > 0 && target !== skipped;
      return {
        enabled: true,
        available,
        canUpdate: available && changes.trim() === '',
        commits,
        current,
        target,
        reason: changes.trim() ? 'local-changes' : null,
      };
    } catch {
      return this.disabled('check-failed');
    }
  }

  async skip(target: string): Promise<void> {
    if (!/^[a-f\d]{40,64}$/i.test(target)) throw new Error('Invalid update commit');
    await this.run('git', ['update-ref', 'refs/ai-cli-deck/skipped-update', target], this.root);
  }

  async apply(target: string): Promise<void> {
    const status = await this.check();
    if (!status.canUpdate || status.target !== target || status.current === null)
      throw new Error('Update is no longer available or the working tree has local changes');
    const script = resolve(this.root, 'scripts/windows/update-desktop.ps1');
    if (!existsSync(script)) throw new Error('The desktop update script is missing');
    await this.launch(
      'powershell.exe',
      [
        '-NoProfile',
        '-ExecutionPolicy',
        'Bypass',
        '-File',
        script,
        '-Repository',
        this.root,
        '-ServerPid',
        String(this.serverPid),
        '-CurrentCommit',
        status.current,
        '-TargetCommit',
        target,
        '-Port',
        String(this.port),
      ],
      this.root,
    );
  }

  private async tryRun(command: string, args: string[]): Promise<string> {
    try {
      return (await this.run(command, args, this.root)).trim();
    } catch {
      return '';
    }
  }

  private isDeckRoot(gitRoot: string): boolean {
    if (resolve(gitRoot).toLowerCase() !== resolve(this.root).toLowerCase()) return false;
    const manifest: unknown = JSON.parse(readFileSync(resolve(this.root, 'package.json'), 'utf8'));
    return (
      typeof manifest === 'object' &&
      manifest !== null &&
      'name' in manifest &&
      manifest.name === 'ai-cli-deck'
    );
  }

  private disabled(reason: DesktopUpdate['reason']): DesktopUpdate {
    return {
      enabled: false,
      available: false,
      canUpdate: false,
      commits: 0,
      current: null,
      target: null,
      reason,
    };
  }
}
