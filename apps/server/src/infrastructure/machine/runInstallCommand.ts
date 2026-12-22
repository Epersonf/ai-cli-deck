import { spawn } from 'node:child_process';

/** The end of an installer's output is where it says what went wrong; the rest is noise. */
const DETAIL_CHARS = 600;
const KEEP_CHARS = 64 * 1024;

const tail = (text: string): string => (text.length > KEEP_CHARS ? text.slice(-KEEP_CHARS) : text);

/**
 * Runs one step of an optional tool install. The caller picks the time limit (a download plus a build
 * takes minutes on a phone) and gets back an error short enough to show to the person.
 * `onLine` receives the output as it is written (progress bars redraw with \r, so those count as lines too).
 */
export function runInstallCommand(
  file: string,
  args: string[],
  env: Record<string, string>,
  timeoutMs: number,
  onLine?: (line: string) => void,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(file, args, { env, stdio: ['ignore', 'pipe', 'pipe'], detached: process.platform !== 'win32' });
    let stdout = '';
    let stderr = '';
    let killed = false;
    const timer = setTimeout(() => {
      killed = true;
      if (child.pid !== undefined && process.platform !== 'win32') {
        try { process.kill(-child.pid, 'SIGKILL'); } catch { /* Process already exited. */ }
      } else child.kill('SIGKILL');
    }, timeoutMs);
    const feed = (sink: (text: string) => void) => {
      let partial = '';
      return (chunk: Buffer) => {
        const text = chunk.toString('utf8');
        sink(text);
        const parts = (partial + text).split(/[\r\n]+/);
        partial = parts.pop() ?? '';
        for (const line of parts) if (line.trim()) onLine?.(line);
      };
    };
    child.stdout.on('data', feed((text) => (stdout = tail(stdout + text))));
    child.stderr.on('data', feed((text) => (stderr = tail(stderr + text))));
    child.on('error', (error) => {
      clearTimeout(timer);
      reject(new Error(error.message.slice(-DETAIL_CHARS)));
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code === 0 && !killed) return resolve(stdout);
      const detail = (stderr.trim() || stdout.trim() || `exited with code ${code ?? 'unknown'}`).slice(-DETAIL_CHARS);
      const prefix = killed ? `timed out after ${Math.round(timeoutMs / 1000)}s: ` : '';
      reject(new Error(`${prefix}${detail}`));
    });
  });
}
