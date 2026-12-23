import type { TailnetNode } from './TailnetNode.js';

/** A node as Tailscale vouches for it right now: its tags come from the tailnet's policy, never from the client. */
export interface TailnetIdentity extends TailnetNode {
  tags: readonly string[];
}
