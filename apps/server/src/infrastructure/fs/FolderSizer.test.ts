import { lstat, mkdir, mkdtemp, readdir, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FolderSizer } from './FolderSizer.js';

describe('FolderSizer', () => {
  it('adds regular file bytes recursively and does not follow symlinks', async () => {
    const root = await mkdtemp(join(tmpdir(), 'deck-size-'));
    await mkdir(join(root, 'nested'));
    await writeFile(join(root, 'a.txt'), '123');
    await writeFile(join(root, 'nested', 'b.txt'), '12345');
    await symlink(join(root, 'nested'), join(root, 'link'));

    await expect(new FolderSizer().size(root, '')).resolves.toBe(8);
    await expect(new FolderSizer().size(root, 'a.txt')).resolves.toBe(3);
    await expect(new FolderSizer().size(root, 'link')).resolves.toBe(
      (await lstat(join(root, 'link'))).size,
    );
  });

  it('rejects paths outside the workspace root', async () => {
    const root = await mkdtemp(join(tmpdir(), 'deck-size-'));
    await expect(new FolderSizer().size(root, '../outside')).rejects.toThrow();
  });

  it('returns a partial size when proot reports unsupported or inaccessible entries', async () => {
    const root = await mkdtemp(join(tmpdir(), 'deck-size-partial-'));
    await mkdir(join(root, 'blocked'));
    await writeFile(join(root, 'good.txt'), '1234');
    await writeFile(join(root, 'unsupported.txt'), '12345678');
    await writeFile(join(root, 'blocked', 'hidden.txt'), '123456789');
    const fs = {
      lstat: async (path: string) => {
        if (path.endsWith('unsupported.txt')) throw Object.assign(new Error('function not implemented'), { code: 'ENOSYS' });
        if (path.endsWith('missing.txt')) throw Object.assign(new Error('gone'), { code: 'ENOENT' });
        return lstat(path);
      },
      readdir: async (path: string) => path.endsWith('blocked')
        ? Promise.reject(Object.assign(new Error('permission denied'), { code: 'EACCES' }))
        : readdir(path) as Promise<string[]>,
    };
    await expect(new FolderSizer(fs).size(root, '')).resolves.toBe(4);
    await expect(new FolderSizer(fs).size(root, 'missing.txt')).resolves.toBe(0);
  });

  it('returns zero when the workspace root metadata call is unsupported', async () => {
    const root = await mkdtemp(join(tmpdir(), 'deck-size-enosys-'));
    const fs = {
      lstat: async () => { throw Object.assign(new Error('function not implemented'), { code: 'ENOSYS' }); },
      readdir: async () => [],
    };
    await expect(new FolderSizer(fs).size(root, '')).resolves.toBe(0);
  });
});
