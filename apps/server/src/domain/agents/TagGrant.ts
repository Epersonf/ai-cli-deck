import type { AgentScope } from './AgentScope.js';
import type { TagNode } from './TagNode.js';

/** What the owner approved once for a Tailscale tag: every node that carries it gets these scopes. */
export interface TagGrant {
  tag: string;
  scopes: AgentScope[];
  approvedAt: string;
  nodes: TagNode[];
}
