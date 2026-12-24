import { describe, expect, it, vi } from 'vitest';
import type { PluginContext } from '../../domain/providerPlugin.js';
import { FakeChild } from '../../testing/fakeLoginChild.js';
import create from './index.js';

describe('OpenCode installation', () => {
  it('installs into the directory checked by the OpenCode binary resolver', async () => {
    const run = vi.fn(async () => ({ code: 0, output: 'changed 3 packages' }));
    const context: PluginContext = {
      profile: { id: 'test', label: 'Test', base: 'opencode', values: {} },
      home: '/tmp/opencode-test',
      env: () => ({}),
      loginEnv: () => ({}),
      statusEnv: () => ({}),
      resolve: () => null,
      run,
      startLogin: () => new FakeChild(),
    };

    await create(context).install?.();

    expect(run).toHaveBeenCalledWith([
      'npm',
      'install',
      '-g',
      '--prefix',
      expect.stringMatching(/[\\/]\.opencode$/),
      '@opencode/cli',
    ]);
  });
});
