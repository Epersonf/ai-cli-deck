import type { AgentAuditEvent } from '../../domain/agents/AgentAuditEvent.js';
import { AGENT_SCOPES } from '../../domain/agents/agentScopes.js';
import type { AgentAsk } from '../../domain/agents/AgentAsk.js';
import type { AgentAudit } from '../../domain/agents/AgentAudit.js';
import type { AgentGrant } from '../../domain/agents/AgentGrant.js';
import type { AgentScope } from '../../domain/agents/AgentScope.js';
import { AskRefused } from '../../domain/agents/AskRefused.js';
import { codeMatches } from '../../domain/agents/codeMatches.js';
import type { GrantStore } from '../../domain/agents/GrantStore.js';
import type { TailnetNode } from '../../domain/agents/TailnetNode.js';
import { notFound } from '../../domain/errors.js';

const TTL_MS = 10 * 60_000;
const WINDOW_MS = 60 * 60_000;
const MAX_ASKS_PER_WINDOW = 5;
const MAX_WRONG_CODES = 5;

export type AskOutcome = { status: 'pending' | 'approved' | 'refused' | 'expired'; scopes: AgentScope[] };

interface Deps {
  now(): number;
  newId(): string;
  /** A fresh six digit code. */
  newCode(): string;
  store: GrantStore;
  audit: AgentAudit;
}

/** External agents asking to pair, what the owner approved, and who may do what. Identity is the tailnet node id. */
export class AgentPairing {
  private readonly asks = new Map<string, AgentAsk>();
  private readonly ended = new Map<string, { nodeId: string; outcome: AskOutcome['status']; scopes: AgentScope[] }>();
  private readonly history = new Map<string, number[]>();
  private granted = new Map<string, AgentGrant>();

  constructor(private readonly d: Deps) {}

  async restore(): Promise<void> {
    this.granted = new Map((await this.d.store.load()).map((grant) => [grant.node.id, grant]));
  }

  ask(node: TailnetNode, name: string, scopes: readonly AgentScope[]): AgentAsk {
    this.expire();
    if (this.pending().some((ask) => ask.node.id === node.id)) throw new AskRefused(409, 'A request is already waiting for this node');
    const recent = (this.history.get(node.id) ?? []).filter((at) => at > this.d.now() - WINDOW_MS);
    if (recent.length >= MAX_ASKS_PER_WINDOW) throw new AskRefused(429, 'Too many pairing requests from this node; try later');
    this.history.set(node.id, [...recent, this.d.now()]);
    const ask: AgentAsk = { id: this.d.newId(), node, name, scopes: AGENT_SCOPES.filter((scope) => scopes.includes(scope)), expiresAt: new Date(this.d.now() + TTL_MS).toISOString(), code: this.d.newCode(), wrongCodes: 0, approvedScopes: null };
    this.asks.set(ask.id, ask);
    this.d.audit.record({ kind: 'asked', nodeId: node.id, detail: `${name} asked for ${ask.scopes.join(',') || 'nothing'}` });
    return ask;
  }

  pending(): AgentAsk[] {
    this.expire();
    return [...this.asks.values()];
  }

  /** What the asking node sees of its own request; any other node gets "not found". */
  statusFor(id: string, node: TailnetNode): AskOutcome & { expiresAt?: string } {
    this.expire();
    const open = this.asks.get(id);
    if (open) {
      if (open.node.id !== node.id) throw notFound('Pairing request');
      return { status: 'pending', scopes: open.scopes, expiresAt: open.expiresAt };
    }
    const done = this.ended.get(id);
    if (!done || done.nodeId !== node.id) throw notFound('Pairing request');
    return { status: done.outcome, scopes: done.scopes };
  }

  /** The owner keeps only these scopes of what the agent asked for; the agent pairs when its code comes back. */
  choose(id: string, scopes: readonly AgentScope[]): AgentAsk {
    const ask = this.open(id);
    ask.approvedScopes = ask.scopes.filter((scope) => scopes.includes(scope));
    return ask;
  }

  /** The owner pairs the agent now, with these scopes, without waiting for its code. */
  async approve(id: string, scopes: readonly AgentScope[]): Promise<AgentGrant> {
    return this.pair(this.choose(id, scopes));
  }

  private open(id: string): AgentAsk {
    this.expire();
    const ask = this.asks.get(id);
    if (!ask) throw notFound('Pairing request');
    return ask;
  }

  /** The asking node proves it got the code from the owner, and the right code pairs it. */
  async confirm(id: string, node: TailnetNode, code: string): Promise<AskOutcome> {
    this.expire();
    const ask = this.asks.get(id);
    if (!ask || ask.node.id !== node.id) throw notFound('Pairing request');
    if (!codeMatches(ask.code, code)) return this.wrongCode(ask);
    await this.pair(ask);
    return this.statusFor(id, node);
  }

  private wrongCode(ask: AgentAsk): never {
    ask.wrongCodes += 1;
    if (ask.wrongCodes < MAX_WRONG_CODES) throw new AskRefused(403, 'Wrong code');
    this.refuse(ask.id);
    throw new AskRefused(429, 'Too many wrong codes; the request ended');
  }

  private async pair(ask: AgentAsk): Promise<AgentGrant> {
    const approved = ask.approvedScopes ?? ask.scopes;
    const grant: AgentGrant = { node: ask.node, name: ask.name, scopes: approved, approvedAt: new Date(this.d.now()).toISOString() };
    this.asks.delete(ask.id);
    this.ended.set(ask.id, { nodeId: ask.node.id, outcome: 'approved', scopes: approved });
    this.granted.set(ask.node.id, grant);
    await this.d.store.save([...this.granted.values()]);
    this.d.audit.record({ kind: 'approved', nodeId: ask.node.id, detail: `scopes ${approved.join(',') || 'none'}` });
    return grant;
  }

  refuse(id: string): void {
    const ask = this.asks.get(id);
    if (!ask) throw notFound('Pairing request');
    this.asks.delete(id);
    this.ended.set(id, { nodeId: ask.node.id, outcome: 'refused', scopes: [] });
    this.d.audit.record({ kind: 'refused', nodeId: ask.node.id, detail: ask.name });
  }

  /** Takes effect on the next request of that node, open connections included, because every request is checked here. */
  async revoke(nodeId: string): Promise<void> {
    if (!this.granted.delete(nodeId)) throw notFound('Paired agent');
    await this.d.store.save([...this.granted.values()]);
    this.d.audit.record({ kind: 'revoked', nodeId, detail: 'revoked by the owner' });
  }

  /** Journals an action of an approved agent next to the pairing events. */
  record(event: Omit<AgentAuditEvent, 'at'>): void {
    this.d.audit.record(event);
  }

  grantOf(nodeId: string): AgentGrant | null {
    return this.granted.get(nodeId) ?? null;
  }

  grants(): AgentGrant[] {
    return [...this.granted.values()];
  }

  private expire(): void {
    for (const ask of [...this.asks.values()]) {
      if (Date.parse(ask.expiresAt) > this.d.now()) continue;
      this.asks.delete(ask.id);
      this.ended.set(ask.id, { nodeId: ask.node.id, outcome: 'expired', scopes: [] });
      this.d.audit.record({ kind: 'expired', nodeId: ask.node.id, detail: ask.name });
    }
  }
}
