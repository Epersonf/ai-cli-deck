import { describe, expect, it } from 'vitest';
import type { FilesPort, GitPort } from '../domain/ports.js';
import { WorkspaceService } from './WorkspaceService.js';

const entry = (name: string, kind: 'file' | 'dir' = 'file') => ({ name, path: name, kind });

function setup(ignoredByGit: string[]) {
  const files: FilesPort = {
    list: () =>
      Promise.resolve([
        entry('src', 'dir'),
        entry('dist', 'dir'),
        entry('.git', 'dir'),
        entry('a.ts'),
      ]),
    size: () => Promise.resolve(321),
    read: () => Promise.reject(new Error('unused')),
    resolveFile: () => Promise.reject(new Error('unused')),
    find: () => Promise.resolve(['a.ts']),
    remove: () => Promise.reject(new Error('unused')),
  };
  const git: GitPort = {
    status: () => Promise.reject(new Error('unused')),
    ignoredPaths: (_cwd, paths) =>
      Promise.resolve(new Set(paths.filter((p) => ignoredByGit.includes(p)))),
  };
  const sessions = { get: () => ({ cwd: '/w' }) as never };
  return new WorkspaceService({ sessions, files, git });
}

describe('WorkspaceService.tree', () => {
  it('marks git-ignored entries and keeps them visible', async () => {
    const tree = await setup(['dist']).tree('s1', '', { hidden: false, ignored: true });
    expect(tree.map((e) => [e.name, e.ignored])).toEqual([
      ['dist', true],
      ['src', false],
      ['a.ts', false],
    ]);
  });

  it('drops git-ignored entries unless asked', async () => {
    const tree = await setup(['dist']).tree('s1', '', { hidden: true, ignored: false });
    expect(tree.map((e) => e.name)).toEqual(['src', 'a.ts']);
  });

  it('marks .git as ignored when internals are shown', async () => {
    const tree = await setup([]).tree('s1', '', { hidden: true, ignored: true });
    expect(tree.find((e) => e.name === '.git')?.ignored).toBe(true);
  });
});

describe('WorkspaceService.find', () => {
  it('asks the files port inside the session folder', async () => {
    expect(await setup([]).find('s1', 'a')).toEqual(['a.ts']);
  });
});

describe('WorkspaceService.size', () => {
  it('measures paths inside the session folder', async () => {
    expect(await setup([]).size('s1', 'src')).toBe(321);
  });
});
