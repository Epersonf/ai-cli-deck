import { describe, expect, it, vi } from 'vitest';
import { createProviderRegistry } from '../infrastructure/providers/registry.js';
import { createBuiltin } from '../infrastructure/providers/claude.js';
import type { ProfileService } from './ProfileService.js';
import { RemoteControlService } from './RemoteControlService.js';

function make(saved: string[] = []) {
  const stop = vi.fn();
  const launcher = { start: vi.fn(() => ({ stop })) };
  const store = { load: vi.fn(async () => saved), save: vi.fn(async () => undefined) };
  const providers = createProviderRegistry([
    createBuiltin('claude', 'Claude Code', 'claude'),
    createBuiltin('codex', 'Codex', 'codex'),
  ]);
  const profiles = { list: () => [] } as unknown as ProfileService;
  const service = new RemoteControlService({
    providers,
    profiles,
    launcher,
    store,
    directory: '/work',
    port: 1,
  });
  return { service, launcher, store, stop };
}

describe('RemoteControlService', () => {
  it('starts when checked and stops when unchecked', async () => {
    const { service, launcher, store, stop } = make();
    await service.set('claude', true);
    expect(launcher.start).toHaveBeenCalledOnce();
    expect(store.save).toHaveBeenLastCalledWith(['claude']);
    await service.set('claude', false);
    expect(stop).toHaveBeenCalledOnce();
    expect(service.info('claude')?.enabled).toBe(false);
  });

  it('restarts the saved ones on load', async () => {
    const { service, launcher } = make(['claude']);
    await service.load();
    expect(launcher.start).toHaveBeenCalledOnce();
  });

  it('is only for the official Claude provider', async () => {
    const { service } = make();
    expect(service.info('codex')).toBeUndefined();
    await expect(service.set('codex', true)).rejects.toThrow();
  });
});
