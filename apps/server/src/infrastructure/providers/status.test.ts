import { SETUP_SPECS } from '@deck/shared';
import { describe, expect, it, vi } from 'vitest';
import { ProviderStatusResolver, findExecutable, type StatusDeps } from './status.js';

function deps(
  files: string[],
  env: Record<string, string> = {},
  platform: NodeJS.Platform = 'linux',
): StatusDeps {
  const present = new Set(files);
  return {
    env: { PATH: platform === 'win32' ? 'C:\\bin' : '/usr/bin:/opt/bin', ...env },
    home: '/home/u',
    platform,
    exists: (p) => Promise.resolve(present.has(p)),
    sdkBinary: () => false,
  };
}

describe('findExecutable', () => {
  it('searches every PATH entry', async () => {
    expect(await findExecutable('claude', deps(['/opt/bin/claude']))).toBe(true);
    expect(await findExecutable('claude', deps(['/elsewhere/claude']))).toBe(false);
  });

  it('honours PATHEXT on Windows', async () => {
    const win = deps(['C:\\bin\\claude.CMD'], { PATHEXT: '.EXE;.CMD' }, 'win32');
    expect(await findExecutable('claude', win)).toBe(true);
  });

  it('checks explicit paths directly', async () => {
    expect(await findExecutable('/x/tool', deps(['/x/tool']))).toBe(true);
  });
});

const resolver = (d: StatusDeps) => new ProviderStatusResolver(SETUP_SPECS, d);

describe('ProviderStatusResolver', () => {
  it('treats a profile like its base CLI, so it installs the base', async () => {
    const r = resolver(deps([]));
    r.alias('work', 'claude');
    expect(await r.resolve('work')).toMatchObject({ status: 'missing', setupId: 'claude' });
    r.unregister('work');
    expect((await r.resolve('work')).status).toBe('ready');
  });

  it('only reports whether the CLI is installed, never whether it is signed in', async () => {
    expect(await resolver(deps([])).resolve('claude')).toEqual({
      status: 'missing',
      hint: 'claude is not installed',
      canInstall: true,
      setupId: 'claude',
    });
    expect((await resolver(deps(['/usr/bin/claude'])).resolve('claude')).status).toBe('ready');
    expect((await resolver(deps(['/usr/bin/codex'])).resolve('codex')).status).toBe('ready');
  });

  it('shares the claude binary with the DeepSeek provider', async () => {
    const r = resolver(deps(['/usr/bin/claude']));
    r.alias('claude-deepseek', 'claude');
    expect((await r.resolve('claude-deepseek')).status).toBe('ready');
    const none = resolver(deps([]));
    none.alias('claude-deepseek', 'claude');
    expect((await none.resolve('claude-deepseek')).status).toBe('missing');
  });

  it('needs no claude binary when the SDK ships its own, but codex must be installed', async () => {
    const bundled = { ...deps([]), sdkBinary: () => true };
    expect((await resolver(bundled).resolve('claude')).status).toBe('ready');
    expect((await resolver(bundled).resolve('codex')).status).toBe('missing');
  });

  it('trusts anything it has no installer for', async () => {
    expect((await resolver(deps([])).resolve('whatever')).status).toBe('ready');
  });

  it('searches PATH once for profiles that share a CLI', async () => {
    const base = deps([]);
    const exists = vi.fn(base.exists);
    const r = resolver({ ...base, exists });
    r.alias('a', 'codex');
    r.alias('b', 'codex');
    await Promise.all([r.resolve('a'), r.resolve('b'), r.resolve('codex')]);
    const first = exists.mock.calls.length;
    await r.resolve('a');
    expect(exists.mock.calls.length).toBe(first);
    expect(first).toBe(2); // two PATH entries, searched once
  });

  it('sees a CLI that was installed after a fresh lookup is asked for', async () => {
    const present = new Set<string>();
    const r = resolver({ ...deps([]), exists: (p) => Promise.resolve(present.has(p)) });
    expect((await r.resolve('codex')).status).toBe('missing');
    present.add('/usr/bin/codex');
    expect((await r.resolve('codex')).status).toBe('missing');
    expect((await r.resolve('codex', { fresh: true })).status).toBe('ready');
  });

  it('checks the official agy binary for Antigravity profiles without offering npm installation', async () => {
    const missing = resolver(deps([]));
    missing.alias('google-profile', 'antigravity');
    expect(await missing.resolve('google-profile')).toMatchObject({
      status: 'missing',
      canInstall: false,
      setupId: 'antigravity',
    });
    const installed = resolver(deps(['/usr/bin/agy']));
    installed.alias('google-profile', 'antigravity');
    expect((await installed.resolve('google-profile')).status).toBe('ready');
  });
});
