// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { runShell, shellWaiting, withShellOutput } from './shellOutput';

afterEach(() => vi.restoreAllMocks());

describe('commands run with !', () => {
  it('hold their output for the next message, once', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        new Response(
          JSON.stringify({
            exitCode: 1,
            output: 'boom\n',
            truncated: false,
            timedOut: false,
            shell: 'bash',
            platform: 'linux',
            cwd: '/w',
          }),
          { headers: { 'content-type': 'application/json' } },
        ),
      ),
    );
    await runShell('s1', '/w', 'make');
    expect(shellWaiting('s1')).toBe(1);
    const sent = withShellOutput('s1', 'why did it fail?');
    expect(sent).toContain('$ make (exit 1)\nboom');
    expect(sent.endsWith('why did it fail?')).toBe(true);
    expect(withShellOutput('s1', 'again')).toBe('again');
  });
});
