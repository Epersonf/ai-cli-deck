// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { AgentPairingPanel } from './AgentPairingPanel';
import { AgentScopeBoxes } from './AgentScopeBoxes';
import { AgentTagPanel } from './AgentTagPanel';
import type { AgentScope } from './agentPairing';
import { usePairing } from './pairingStore';

vi.mock('../../shared/api/endpoints', () => ({ api: { agentPairing: vi.fn(), agentTags: vi.fn(), revokeAgent: vi.fn() } }));

const node = { id: 'nVM', name: 'cloud-vm', ip: '100.64.0.7' };
const render = async (element: React.ReactElement): Promise<HTMLElement> => {
  const host = document.createElement('div');
  await act(async () => createRoot(host).render(element));
  return host;
};

describe('full access notice', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    usePairing.setState({ state: { scopes: [], pending: [], agents: [] }, seen: [] });
  });

  it('offers full access as a scope and says what it means once it is ticked', async () => {
    const all: AgentScope[] = ['read', 'files', 'send', 'create', 'full'];
    const off = await render(<AgentScopeBoxes asked={all} chosen={['read']} onChange={() => undefined} />);
    expect(off.querySelector('input[data-scope="full"]')).not.toBeNull();
    expect(off.querySelector('[data-testid="full-access-notice"]')).toBeNull();
    const on = await render(<AgentScopeBoxes asked={all} chosen={['full']} onChange={() => undefined} />);
    expect(on.querySelector('[data-testid="full-access-notice"]')?.textContent).toMatch(/commands on the phone/i);
  });

  it('marks a connected agent that has full access, and lets the owner revoke it', async () => {
    vi.mocked(api.agentPairing).mockResolvedValue({ scopes: ['full'], pending: [], agents: [{ node, name: 'Duet', scopes: ['full'], approvedAt: 'x' }] });
    vi.mocked(api.revokeAgent).mockResolvedValue(undefined);
    const host = await render(<AgentPairingPanel />);
    expect(host.querySelector('[data-testid="full-access-notice"]')).not.toBeNull();
    await act(async () => void (host.querySelector('[data-action="revoke-agent"]') as HTMLElement).click());
    expect(api.revokeAgent).toHaveBeenCalledWith('nVM');
  });

  it('marks a tag that has full access', async () => {
    vi.mocked(api.agentTags).mockResolvedValue({ scopes: ['full'], tags: [{ tag: 'tag:ai-client', scopes: ['full'], approvedAt: 'x', nodes: [] }] });
    const host = await render(<AgentTagPanel />);
    expect(host.querySelector('[data-testid="full-access-notice"]')).not.toBeNull();
  });
});
