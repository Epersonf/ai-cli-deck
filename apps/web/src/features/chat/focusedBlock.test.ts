import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { applyEvent, type Block } from './blocks';
import { focusedBlock } from './focusedBlock';

const sent = (id: string, from: string, at: string): ChatEvent => ({
    t: 'user',
    id,
    text: id,
    attachments: [],
    at,
    origin: { sessionId: from, name: from, calledAt: at },
  });

describe('focusedBlock', () => {
  const blocks = [sent('m1', 'a', 'T1'), sent('m2', 'a', 'T2'), sent('m3', 'b', 'T2')].reduce(
    applyEvent,
    [] as Block[],
  );

  it('finds the message by sender and time', () =>
    expect(focusedBlock(blocks, { sessionId: 'x', from: 'b', at: 'T2' })?.id).toBe('m3'));

  it('finds nothing when it is not loaded', () =>
    expect(focusedBlock(blocks, { sessionId: 'x', from: 'a', at: 'T9' })).toBeUndefined());
});
