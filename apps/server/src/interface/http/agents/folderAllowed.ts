import { relative, resolve } from 'node:path';

/** Whether `target` is one of the allowed folders or inside one. */
export function folderAllowed(roots: readonly string[], target: string): boolean {
  return roots.some((root) => {
    const up = relative(resolve(root), resolve(target));
    return up === '' || (!up.startsWith('..') && !up.startsWith('/'));
  });
}
