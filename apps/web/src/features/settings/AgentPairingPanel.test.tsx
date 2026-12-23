// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { AgentPairingPanel } from './AgentPairingPanel';
import type { AgentPairing } from './agentPairing';
import { usePairing } from './pairingStore';

vi.mock('../../shared/api/endpoints', () => ({ api: { agentPairing: vi.fn(), approveAgent: vi.fn(), refuseAgent: vi.fn(), revokeAgent: vi.fn() } }));

const node = { id: 'nABC', name: 'cloud-vm', ip: '100.64.0.9' };
const state: AgentPairing = {
  scopes: ['read', 'files', 'send', 'create'],
  pending: [{ id: 'req1', node, name: 'Duet', scopes: ['read', 'files'], code: '482913', approvedScopes: null, expiresAt: '2026-12-23T12:00:00Z' }],
  agents: [{ node: { id: 'nOLD', name: 'old-vm', ip: '100.64.0.5' }, name: 'Other', scopes: ['read'], approvedAt: '2026-12-23T11:00:00Z' }],
};

async function mount(): Promise<HTMLElement> {
  const host = document.createElement('div');
  await act(async () => createRoot(host).render(<AgentPairingPanel />));
  return host;
}

describe('agent pairing panel', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    usePairing.setState({ state: { scopes: [], pending: [], agents: [] }, seen: ['req1'] });
    vi.mocked(api.agentPairing).mockResolvedValue(state);
    vi.mocked(api.approveAgent).mockResolvedValue({ paired: false });
    vi.mocked(api.revokeAgent).mockResolvedValue(undefined);
  });

  it('shows node name, IP, given name and scopes of a request and the connected agents', async () => {
    const host = await mount();
    expect(host.textContent).toContain('cloud-vm');
    expect(host.textContent).toContain('100.64.0.9');
    expect(host.textContent).toContain('Duet');
    expect(host.querySelectorAll('[data-scope]')).toHaveLength(2);
    expect(host.querySelector('[data-testid="agent-connected"]')?.textContent).toContain('old-vm');
  });

  it('shows the six-digit code the owner passes to the agent', async () => {
    const host = await mount();
    expect(host.querySelector('[data-testid="pair-code"]')?.textContent).toBe('482913');
  });

  it('after approval waits for the agent code instead of offering approve again', async () => {
    const first = state.pending[0]!;
    vi.mocked(api.agentPairing).mockResolvedValue({ ...state, pending: [{ ...first, approvedScopes: ['read'] }] });
    const host = await mount();
    expect(host.querySelector('[data-action="approve-agent"]')).toBeNull();
    expect(host.querySelector('[data-testid="agent-waiting"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="pair-code"]')?.textContent).toBe('482913');
  });

  it('refuses a request and shows the failure of a call that fails', async () => {
    vi.mocked(api.refuseAgent).mockRejectedValue(new Error('Server down'));
    const host = await mount();
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="refuse-agent"]')?.click());
    expect(api.refuseAgent).toHaveBeenCalledWith('req1');
    expect(host.textContent).toContain('Server down');
  });

  it('approves only the scopes left ticked and revokes a connected agent', async () => {
    const host = await mount();
    await act(async () => host.querySelector<HTMLInputElement>('[data-scope="files"]')?.click());
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="approve-agent"]')?.click());
    expect(api.approveAgent).toHaveBeenCalledWith('req1', ['read']);
    await act(async () => host.querySelector<HTMLButtonElement>('[data-action="revoke-agent"]')?.click());
    expect(api.revokeAgent).toHaveBeenCalledWith('nOLD');
  });
});
