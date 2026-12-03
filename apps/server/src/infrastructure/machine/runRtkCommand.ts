import { execFile } from 'node:child_process';

/** Runs one RTK hook installer command with the profile-specific environment. */
export function runRtkCommand(
  file: string,
  args: string[],
  env: Record<string, string>,
  cwd?: string,
): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile(file, args, { env, cwd, encoding: 'utf8', timeout: 15_000, maxBuffer: 4 * 1024 * 1024 },
      (error, stdout, stderr) => error
        ? reject(new Error(`${error.message}${stderr ? `: ${stderr}` : ''}`))
        : resolve(stdout));
  });
}
