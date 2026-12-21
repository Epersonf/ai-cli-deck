import { spawn } from 'node:child_process';
import type { ExecResult } from '@deck/shared';

const OUTPUT_LIMIT = 200_000;

export interface ExternalShellOptions {
  cwd: string;
  timeoutSec: number;
  env: NodeJS.ProcessEnv;
  shell: string;
}

function killTree(pid: number): void {
  if (process.platform === 'win32') {
    spawn('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' });
    return;
  }
  try { process.kill(-pid, 'SIGKILL'); } catch { /* Process already exited. */ }
}

function retain(current: string, chunk: Buffer): { value: string; truncated: boolean } {
  const value = current + chunk.toString('utf8');
  return value.length > OUTPUT_LIMIT
    ? { value: value.slice(-OUTPUT_LIMIT), truncated: true }
    : { value, truncated: false };
}

export function runExternalShell(command: string, options: ExternalShellOptions): Promise<ExecResult & { stdout: string; stderr: string }> {
  const windows = process.platform === 'win32';
  const line = windows ? `chcp 65001 >nul & ${command}` : command;
  const child = spawn(options.shell, windows ? ['/d', '/s', '/c', `"${line}"`] : ['-c', line], {
    cwd: options.cwd, env: options.env, detached: !windows, windowsVerbatimArguments: windows, stdio: ['ignore', 'pipe', 'pipe'],
  });
  let stdout = '';
  let stderr = '';
  let truncated = false;
  child.stdout.on('data', (chunk: Buffer) => { const kept = retain(stdout, chunk); stdout = kept.value; truncated ||= kept.truncated; });
  child.stderr.on('data', (chunk: Buffer) => { const kept = retain(stderr, chunk); stderr = kept.value; truncated ||= kept.truncated; });
  let timedOut = false;
  const timer = setTimeout(() => { timedOut = true; if (child.pid !== undefined) killTree(child.pid); }, options.timeoutSec * 1000);
  const base = { stdout: '', stderr: '', output: '', truncated: false, timedOut: false, shell: options.shell, platform: process.platform, cwd: options.cwd };
  return new Promise((resolve) => {
    child.on('error', (error) => { clearTimeout(timer); resolve({ ...base, exitCode: null, stderr: error.message, output: error.message, truncated, timedOut }); });
    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ ...base, exitCode: timedOut ? null : code, stdout, stderr, output: `${stdout}${stderr}`, truncated, timedOut });
    });
  });
}
