import type { AgentScope } from './AgentScope.js';
import type { TailnetNode } from './TailnetNode.js';

/** A request to pair: the owner reads the code on the deck and tells it to the client; the right code pairs it. */
export interface AgentAsk {
  id: string;
  node: TailnetNode;
  name: string;
  scopes: AgentScope[];
  expiresAt: string;
  /** Six digits shown only on the owner's screen; the owner passes them to the client. */
  code: string;
  wrongCodes: number;
  /** What the owner narrowed it to before the code came back; null keeps what the agent asked for. */
  approvedScopes: AgentScope[] | null;
}
