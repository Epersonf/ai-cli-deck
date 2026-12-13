import { describe, expect, it, vi } from 'vitest';
import { DesktopUpdateService } from './DesktopUpdateService.js';

const git = (results: string[]) => vi.fn(async () => results.shift() ?? '');

describe('DesktopUpdateService', () => {
  it('reports upstream commits and blocks tracked local changes', async () => {
    const root = process.cwd();
    const run = git([root, 'main', '', 'a1', 'b2', '2', '0', ' M tracked.ts', '']);
    const service = new DesktopUpdateService(root, 10, 'win32', 7842, run, vi.fn());
    const status = await service.check();
    expect(status).toMatchObject({ available: true, commits: 2, canUpdate: false });
  });

  it('does not offer updates on mobile or another operating system', async () => {
    const run = vi.fn();
    const service = new DesktopUpdateService('/deck', 10, 'linux', 7842, run, vi.fn());
    expect((await service.check()).available).toBe(false);
    expect(run).not.toHaveBeenCalled();
  });

  it('stores the selected upstream commit as skipped', async () => {
    const root = process.cwd();
    const run = git([]);
    const service = new DesktopUpdateService(root, 10, 'win32', 7842, run, vi.fn());
    const commit = 'b'.repeat(40);
    await service.skip(commit);
    expect(run).toHaveBeenLastCalledWith(
      'git',
      ['update-ref', 'refs/ai-cli-deck/skipped-update', commit],
      root,
    );
  });

  it('hides the exact upstream commit already marked as skipped', async () => {
    const root = process.cwd();
    const target = 'c'.repeat(40);
    const run = git([root, 'main', '', 'a1', target, '3', '0', '', target]);
    const service = new DesktopUpdateService(root, 10, 'win32', 7842, run, vi.fn());
    expect((await service.check()).available).toBe(false);
  });
});
