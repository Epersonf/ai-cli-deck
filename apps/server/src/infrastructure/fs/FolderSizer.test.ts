import { lstat, mkdir, mkdtemp, symlink, writeFile } from 'node:fs/promises';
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
});
