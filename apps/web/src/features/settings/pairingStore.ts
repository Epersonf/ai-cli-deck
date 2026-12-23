import { create } from 'zustand';
import { api } from '../../shared/api/endpoints';
import { useApprovals } from '../approvals/approvalsStore';
import type { AgentPairing, AgentScope } from './agentPairing';

interface PairingState {
  state: AgentPairing;
  /** Requests already shown, so the popup opens once per request. */
  seen: string[];
  refresh(): Promise<void>;
  /** Keeps only these scopes of a request; the list changes at once and the server is told after. */
  choose(id: string, scopes: AgentScope[]): Promise<void>;
  /** Refuses a request; it leaves the list at once. */
  refuse(id: string): Promise<void>;
  revoke(nodeId: string): Promise<void>;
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
  async choose(id, scopes) {
    set({ state: { ...get().state, pending: get().state.pending.map((ask) => (ask.id === id ? { ...ask, approvedScopes: scopes } : ask)) } });
    await api.setAgentScopes(id, scopes).catch(async (reason: unknown) => { await get().refresh(); throw reason; });
  },
  async refuse(id) {
    const before = get().state;
    set({ state: { ...before, pending: before.pending.filter((ask) => ask.id !== id) } });
    await api.refuseAgent(id).catch((reason: unknown) => { set({ state: before }); throw reason; });
  },
  async revoke(nodeId) {
    const before = get().state;
    set({ state: { ...before, agents: before.agents.filter((agent) => agent.node.id !== nodeId) } });
    await api.revokeAgent(nodeId).catch((reason: unknown) => { set({ state: before }); throw reason; });
  },
}));
