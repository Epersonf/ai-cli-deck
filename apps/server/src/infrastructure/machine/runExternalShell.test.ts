import { describe, expect, it } from 'vitest';
import { runExternalShell } from './runExternalShell.js';

const options = { cwd: process.cwd(), timeoutSec: 1, env: process.env, shell: '/bin/sh' };

describe('external shell runner', () => {
  it('keeps stdout and stderr separate', async () => {
    const result = await runExternalShell("printf out; printf err >&2", options);
    expect(result).toMatchObject({ stdout: 'out', stderr: 'err', exitCode: 0, timedOut: false });
  });

  it('kills the process group when timeout expires', async () => {
    const result = await runExternalShell('sleep 5', options);
    expect(result).toMatchObject({ exitCode: null, timedOut: true });
  });

  it('bounds output and marks truncation', async () => {
    const result = await runExternalShell("yes x | head -c 250000", options);
    expect(result.stdout.length).toBeLessThanOrEqual(200_000);
    expect(result.truncated).toBe(true);
  });
});
