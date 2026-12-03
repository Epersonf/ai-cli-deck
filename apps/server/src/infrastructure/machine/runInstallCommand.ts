import { execFile } from 'node:child_process';

/** The end of an installer's output is where it says what went wrong; the rest is noise. */
const DETAIL_CHARS = 600;

/**
 * Runs one step of an optional tool install. The caller picks the time limit (a download plus a build
 * takes minutes on a phone) and gets back an error short enough to show to the person.
 */
export function runInstallCommand(
  file: string,
  args: string[],
  env: Record<string, string>,
  timeoutMs: number,
): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile(
      file,
      args,
      { env, encoding: 'utf8', timeout: timeoutMs, maxBuffer: 16 * 1024 * 1024 },
      (error, stdout, stderr) => {
        if (!error) return resolve(stdout);
        const detail = (stderr.trim() || stdout.trim() || error.message).slice(-DETAIL_CHARS);
        const prefix = error.killed ? `timed out after ${Math.round(timeoutMs / 1000)}s: ` : '';
        reject(new Error(`${prefix}${detail}`));
      },
    );
  });
}
