import { AGENT_SCOPES } from '../../domain/agents/agentScopes.js';
import type { AgentAudit } from '../../domain/agents/AgentAudit.js';
import type { AgentGrant } from '../../domain/agents/AgentGrant.js';
import type { AgentScope } from '../../domain/agents/AgentScope.js';
import type { TagGrant } from '../../domain/agents/TagGrant.js';
import type { TagGrantStore } from '../../domain/agents/TagGrantStore.js';
import type { TailnetIdentity } from '../../domain/agents/TailnetIdentity.js';
import { toAgentTag } from '../../domain/agents/toAgentTag.js';
import { invalid, notFound } from '../../domain/errors.js';

interface Deps {
  now(): number;
  store: TagGrantStore;
  audit: AgentAudit;
}

/**
 * Tags the owner approved once. A node whose tag Tailscale confirmed gets the scopes of that tag with no request
 * of its own; the tailnet policy decides which nodes may carry the tag, and the owner decides what it unlocks.
 */
export class TagPairing {
  private granted = new Map<string, TagGrant>();
  private writing: Promise<void> = Promise.resolve();

  constructor(private readonly d: Deps) {}

  async restore(): Promise<void> {
    this.granted = new Map((await this.d.store.load()).map((grant) => [grant.tag, grant]));
  }

  async approve(rawTag: string, scopes: readonly AgentScope[]): Promise<TagGrant> {
    const tag = toAgentTag(rawTag);
    if (tag === null) throw invalid('Not a valid Tailscale tag, expected something like tag:ai-client');
    const previous = this.granted.get(tag);
    const grant: TagGrant = { tag, scopes: AGENT_SCOPES.filter((scope) => scopes.includes(scope)), approvedAt: new Date(this.d.now()).toISOString(), nodes: previous?.nodes ?? [] };
    this.granted.set(tag, grant);
    await this.persist();
    this.d.audit.record({ kind: 'tag-approved', nodeId: tag, detail: `scopes ${grant.scopes.join(',') || 'none'}` });
    return grant;
  }

  /** Takes effect on the next request of every node with this tag, because each request is checked here. */
  async revoke(tag: string): Promise<void> {
    if (!this.granted.delete(tag)) throw notFound('Approved tag');
    await this.persist();
    this.d.audit.record({ kind: 'tag-revoked', nodeId: tag, detail: 'revoked by the owner' });
  }

  tags(): TagGrant[] {
    return [...this.granted.values()];
  }

  /** What the tags of this node give it, or null when none of them was approved. Remembers the node by name. */
  grantFor(node: TailnetIdentity): AgentGrant | null {
    const matched = node.tags.map((tag) => this.granted.get(tag)).filter((grant): grant is TagGrant => grant !== undefined);
    if (matched.length === 0) return null;
    matched.forEach((grant) => this.see(grant, node));
    const scopes = AGENT_SCOPES.filter((scope) => matched.some((grant) => grant.scopes.includes(scope)));
    const approvedAt = matched.map((grant) => grant.approvedAt).sort()[0] ?? '';
    return { node: { id: node.id, name: node.name, ip: node.ip }, name: node.name, scopes, approvedAt };
  }

  /** Resolves when every save started so far has finished. */
  settled(): Promise<void> {
    return this.writing;
  }

  private see(grant: TagGrant, node: TailnetIdentity): void {
    const known = grant.nodes.find((seen) => seen.id === node.id);
    if (known?.name === node.name && known.ip === node.ip) return;
    const entry = { id: node.id, name: node.name, ip: node.ip, firstSeenAt: known?.firstSeenAt ?? new Date(this.d.now()).toISOString() };
    grant.nodes = [...grant.nodes.filter((seen) => seen.id !== node.id), entry];
    void this.persist().catch(() => undefined);
  }

  private persist(): Promise<void> {
    const write = this.writing.then(() => this.d.store.save(this.tags()));
    this.writing = write.catch(() => undefined);
    return write;
  }
}
