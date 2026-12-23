import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { useApprovals } from '../approvals/approvalsStore';
import type { AgentPairing } from './agentPairing';
import { usePairing } from './pairingStore';

vi.mock('../../shared/api/endpoints', () => ({ api: { agentPairing: vi.fn() } }));

const node = { id: 'n1', name: 'duet', ip: '100.64.0.9' };
const ask = (id: string) => ({ id, node, name: 'Duet', scopes: ['read' as const], code: '482913', approvedScopes: null, expiresAt: '2026-12-23T12:00:00Z' });
const state = (...ids: string[]): AgentPairing => ({ scopes: ['read'], pending: ids.map(ask), agents: [] });

describe('pairing store', () => {
  beforeEach(() => {
    usePairing.setState({ state: state(), seen: [] });
    useApprovals.setState({ open: false });
  });

  it('opens the approvals popup once for each new request', async () => {
    vi.mocked(api.agentPairing).mockResolvedValue(state('a'));
    await usePairing.getState().refresh();
    expect(useApprovals.getState().open).toBe(true);
    useApprovals.getState().setOpen(false);
    await usePairing.getState().refresh();
    expect(useApprovals.getState().open).toBe(false);
    vi.mocked(api.agentPairing).mockResolvedValue(state('a', 'b'));
    await usePairing.getState().refresh();
    expect(useApprovals.getState().open).toBe(true);
  });

  it('keeps the last list when a read fails', async () => {
    vi.mocked(api.agentPairing).mockResolvedValue(state('a'));
    await usePairing.getState().refresh();
    vi.mocked(api.agentPairing).mockRejectedValue(new Error('offline'));
    await usePairing.getState().refresh();
    expect(usePairing.getState().state.pending).toHaveLength(1);
  });
});
