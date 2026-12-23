import type { TailnetNode } from './TailnetNode.js';

/** A node that used an approved tag: shown by name so the owner knows what the tag gives access to. */
export interface TagNode extends TailnetNode {
  firstSeenAt: string;
}
