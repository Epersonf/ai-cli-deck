import type { AgentScope } from './AgentScope.js';
import type { TailnetNode } from './TailnetNode.js';

/** An external agent the owner approved: the tailnet node it runs on and what it may do. */
export interface AgentGrant {
  node: TailnetNode;
  name: string;
  scopes: AgentScope[];
  approvedAt: string;
}
