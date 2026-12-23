import type { AgentScope } from './AgentScope.js';
import type { TailnetNode } from './TailnetNode.js';

/** A request to pair, waiting for the owner: it pairs once the owner approved it and its code came back. */
export interface AgentAsk {
  id: string;
  node: TailnetNode;
  name: string;
  scopes: AgentScope[];
  expiresAt: string;
  /** Six digits shown only on the owner's screen; the owner passes them to the client. */
  code: string;
  wrongCodes: number;
  codeConfirmed: boolean;
  approvedScopes: AgentScope[] | null;
}
