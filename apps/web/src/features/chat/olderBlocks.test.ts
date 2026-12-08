import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { fromReplay } from './blocks';
import { olderBlocks } from './olderBlocks';

const user = (id: string): ChatEvent => ({ t: 'user', id, text: id, attachments: [], at: '' });
const end = (): ChatEvent => ({ t: 'turn-end', error: null, costUsd: null, durationMs: null });
const tool = (id: string): ChatEvent => ({ t: 'tool', id, name: 'shell', input: {} });
const result = (id: string, output: string): ChatEvent => ({
  t: 'tool-result',
  id,
  output,
  isError: false,
});
const keys = (blocks: { kind: string; id: string }[]): string[] =>
  blocks.map((b) => `${b.kind}-${b.id}`);

describe('olderBlocks', () => {
  it('draws the same rows as a replay, tool results included', () => {
    const events = [user('u1'), tool('t'), result('t', 'done'), end()];
    const rows = olderBlocks(events, 40);
    expect(rows.map((b) => b.kind)).toEqual(['user', 'tool', 'turn']);
    expect(rows.find((b) => b.kind === 'tool')).toMatchObject({ result: { output: 'done' } });
  });

  it('gives rows ids that cannot clash with the newer rows (Codex reuses ids, rows are numbered)', () => {
    const turn = (n: string): ChatEvent[] => [user(n), tool('item_1'), result('item_1', n), end()];
    const newer = fromReplay(turn('new'), []);
    const older = olderBlocks(turn('old'), 40);
    const all = keys([...older, ...newer]);
    expect(new Set(all).size).toBe(all.length);
  });

  it('keeps pages apart from each other', () => {
    const page = [user('u'), end()];
    const all = keys([...olderBlocks(page, 10), ...olderBlocks(page, 20)]);
    expect(new Set(all).size).toBe(all.length);
  });
});
