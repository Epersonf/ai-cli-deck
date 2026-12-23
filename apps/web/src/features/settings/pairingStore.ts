import { create } from 'zustand';
import { api } from '../../shared/api/endpoints';
import { useApprovals } from '../approvals/approvalsStore';
import type { AgentPairing } from './agentPairing';

interface PairingState {
  state: AgentPairing;
  /** Requests already shown, so the popup opens once per request. */
  seen: string[];
  refresh(): Promise<void>;
}

const EMPTY: AgentPairing = { scopes: [], pending: [], agents: [] };

export const usePairing = create<PairingState>()((set, get) => ({
  state: EMPTY,
  seen: [],
  async refresh() {
    let next: AgentPairing;
    try { next = await api.agentPairing(); } catch { return; }
    const fresh = next.pending.filter((ask) => !get().seen.includes(ask.id));
    set({ state: next, seen: [...get().seen, ...fresh.map((ask) => ask.id)] });
    if (fresh.length > 0) useApprovals.getState().setOpen(true);
  },
}));
