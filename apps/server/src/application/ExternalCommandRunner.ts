import { randomUUID } from 'node:crypto';
import type { ExecBody } from '@deck/shared';
import type { ExternalExecAudit } from './ExternalExecAudit.js';
import { runExternalShell } from '../infrastructure/machine/runExternalShell.js';
import { stat } from 'node:fs/promises';
import { invalid } from '../domain/errors.js';

export interface ExternalExecResult {
  exitCode: number | null;
  stdout: string;
  stderr: string;
  truncated: boolean;
  timedOut: boolean;
  durationMs: number;
  cwd: string;
}

export class ExternalCommandRunner {
  constructor(private readonly audit: ExternalExecAudit, private readonly defaultCwd: string, private readonly shell: string) {}

  async run(body: ExecBody, env: Record<string, string> = {}): Promise<ExternalExecResult> {
    const started = Date.now();
    const cwd = body.cwd ?? this.defaultCwd;
    const directory = await stat(cwd).then((value) => value.isDirectory(), () => false);
    if (!directory) throw invalid('Working directory does not exist or is not a directory');
    const raw = await runExternalShell(body.command, { cwd, timeoutSec: body.timeoutSec, env: { ...process.env, ...env }, shell: this.shell });
    const result = { exitCode: raw.exitCode, stdout: raw.stdout, stderr: raw.stderr, truncated: raw.truncated, timedOut: raw.timedOut, durationMs: Date.now() - started, cwd };
    await this.audit.append({ id: randomUUID(), command: body.command, cwd, startedAt: new Date(started).toISOString(), durationMs: result.durationMs, exitCode: result.exitCode, timedOut: result.timedOut });
    return result;
  }
}
