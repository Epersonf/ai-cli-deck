// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { useProfiles } from '../sessions/profilesStore';
import { IntegrationsDialog } from './IntegrationsDialog';

vi.mock('../../shared/api/endpoints', () => ({
  api: {
    integrations: vi.fn(),
    thermalStatus: vi.fn().mockResolvedValue({ temperatureC: 36.5, thresholdC: 42, activeChats: 0, queuedChats: 0, maxConcurrentChats: 2, paused: false, reason: null, freeMemoryBytes: 2_000_000_000 }),
    setThermalThreshold: vi.fn(),
    aiClientStatus: vi.fn().mockResolvedValue({ enabled: false, state: 'unavailable', url: null }),
  },
}));

describe('integrations dialog', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    useProfiles.setState({
      providers: [
        { id: 'claude', label: 'Claude', agent: 'claude' },
        { id: 'codex', label: 'Codex', agent: 'codex' },
      ] as never,
    });
    vi.mocked(api.integrations).mockResolvedValue([
      {
        kind: 'mcp',
        name: 'private',
        source: 'provider',
        scope: 'claude',
        state: 'unknown',
        detail: null,
        secrets: ['Authorization'],
      },
    ]);
  });

  it('shows configured integrations and secret names without secret values', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<IntegrationsDialog onClose={() => undefined} />));
    expect(api.integrations).toHaveBeenCalledWith('claude');
    expect(host.textContent).toContain('private');
    expect(host.querySelector('[data-testid="ai-client-connection"]')).not.toBeNull();
    expect(host.textContent).toContain('Authorization');
    expect(host.textContent).not.toContain('secret-value');
    await act(async () => root.unmount());
  });

  it('shows integrations from every profile without a profile selector', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<IntegrationsDialog onClose={() => undefined} />));
    expect(api.integrations).toHaveBeenCalledWith('claude');
    expect(api.integrations).toHaveBeenCalledWith('codex');
    expect(host.querySelector('select')).toBeNull();
    await act(async () => root.unmount());
  });

  it('lists only real integrations, never skills', async () => {
    vi.mocked(api.integrations).mockResolvedValue(
      ['prompt-addon', 'workflow-extra'].map((name) => ({
        kind: 'skill' as const,
        name,
        source: 'deck' as const,
        scope: 'claude',
        state: 'ready' as const,
        detail: null,
        secrets: [],
      })).concat([
        { kind: 'mcp' as never, name: 'private', source: 'provider', scope: 'claude', state: 'unknown', detail: null, secrets: [] } as never,
      ]).concat([
        { kind: 'mcp' as never, name: '   ', source: 'provider', scope: 'claude', state: 'ready', detail: null, secrets: [] } as never,
      ]),
    );
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<IntegrationsDialog onClose={() => undefined} />));
    expect(host.textContent).toContain('private');
    for (const name of ['prompt-addon', 'workflow-extra'])
      expect(host.textContent).not.toContain(name);
    await act(async () => root.unmount());
  });

  it('shows a neutral empty state when no real integration exists', async () => {
    vi.mocked(api.integrations).mockResolvedValue([
      { kind: 'skill', name: 'prompt-addon', source: 'deck', scope: 'claude', state: 'ready', detail: null, secrets: [] },
      { kind: 'mcp', name: '  ', source: 'provider', scope: 'claude', state: 'ready', detail: null, secrets: [] },
    ] as never);
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<IntegrationsDialog onClose={() => undefined} />));
    expect(host.textContent).toContain('No real integrations are currently available.');
    expect(host.textContent).not.toMatch(/skills|skill available/i);
    await act(async () => root.unmount());
  });

});
