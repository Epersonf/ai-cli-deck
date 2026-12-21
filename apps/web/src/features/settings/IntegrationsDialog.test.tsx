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
});
