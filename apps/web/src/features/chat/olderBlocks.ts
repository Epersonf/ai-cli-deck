import type { ChatEvent } from '@deck/shared';
import { fromReplay, type Block } from './blocks';

/**
 * The rows of a page of earlier steps (`start`: where it begins in the conversation). Their ids are marked with
 * the page so they cannot clash with the newer rows: Codex reuses item ids every turn and notices and turn ends
 * are numbered by their place in the list.
 */
export function olderBlocks(events: readonly ChatEvent[], start: number): Block[] {
  return fromReplay(events, []).map((block) => ({ ...block, id: `old${start}:${block.id}` }));
}
