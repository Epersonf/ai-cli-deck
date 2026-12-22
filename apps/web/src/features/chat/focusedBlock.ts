import type { Block } from './blocks';
import type { MessageFocus } from './messageFocusStore';

type UserBlock = Extract<Block, { kind: 'user' }>;

/** The row of the message a focus points at, once it is among the loaded rows. */
export const focusedBlock = (
  blocks: readonly Block[],
  target: MessageFocus,
): UserBlock | undefined =>
  blocks.find(
    (block): block is UserBlock =>
      block.kind === 'user' &&
      block.origin?.sessionId === target.from &&
      block.origin.calledAt === target.at,
  );
