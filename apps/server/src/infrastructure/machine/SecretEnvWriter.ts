import { randomUUID } from 'node:crypto';
import type { Stats } from 'node:fs';
import { chmod, lstat, readFile, realpath, rename, unlink, writeFile } from 'node:fs/promises';
import { basename, dirname, isAbsolute, relative, resolve, sep } from 'node:path';

/** Writes one secret into an env file under the session folder, without returning its value. */
export class SecretEnvWriter {
  async write(
    folder: string,
    path: string,
    key: string,
    secret: string,
  ): Promise<{ path: string; key: string; saved: true }> {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) throw new Error('Invalid environment key.');
    const root = await realpath(folder);
    const target = resolve(root, path);
    const local = relative(root, target);
    if (isAbsolute(path) || local === '' || local === '..' || local.startsWith(`..${sep}`))
      throw new Error('Environment file must be inside the chat folder.');
    if (basename(local) !== '.env' && !basename(local).startsWith('.env.'))
      throw new Error('Secret can only be saved to an .env file.');
    const parent = await realpath(dirname(target));
    if (parent !== root && !parent.startsWith(`${root}${sep}`))
      throw new Error('Environment file must be inside the chat folder.');
    let info: Stats | null;
    try {
      info = await lstat(target);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      info = null;
    }
    if (info?.isSymbolicLink() || (info && !info.isFile()))
      throw new Error('Environment file must be a regular file.');

    let original = '';
    try {
      original = await readFile(target, 'utf8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    }
    const assignment = new RegExp(`^\\s*${key}\\s*=`, 'u');
    const lines = original.split(/\r?\n/u).filter((line) => !assignment.test(line));
    while (lines.at(-1) === '') lines.pop();
    lines.push(`${key}=${JSON.stringify(secret)}`);
    const temporary = `${target}.${randomUUID()}.tmp`;
    try {
      await writeFile(temporary, `${lines.join('\n')}\n`, { mode: 0o600, flag: 'wx' });
      await rename(temporary, target);
      await chmod(target, 0o600);
    } finally {
      await unlink(temporary).catch(() => undefined);
    }
    return { path: local, key, saved: true };
  }
}
