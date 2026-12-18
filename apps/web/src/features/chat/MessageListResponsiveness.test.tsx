// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Block } from './blocks';
import { MessageList } from './MessageList';

const { rowRender } = vi.hoisted(() => ({ rowRender: vi.fn() }));
vi.mock('./MessageRow', async () => {
  const { memo } = await import('react');
  return {
    MessageRow: memo(({ block }: { block: Block }) => {
      rowRender(block.id);
      return null;
    }),
  };
});

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
let dispose = (): void => {};

afterEach(() => {
  dispose();
  rowRender.mockClear();
});

describe('message list responsiveness', () => {
  it('rerenders only the streaming row when another token arrives', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    dispose = () => act(() => root.unmount());
    const oldRow: Block = { kind: 'user', id: 'u1', text: 'prompt', attachments: [] };
    const firstAnswer: Block = { kind: 'text', id: 'a1', text: 'a', streaming: true };
    const render = (answer: Block) => (
      <MessageList
        sessionId="s1"
        visible
        blocks={[oldRow, answer]}
        busy
        empty={null}
        older={{ more: false, loading: false, load: () => undefined }}
      />
    );

    act(() => root.render(render(firstAnswer)));
    act(() => root.render(render({ ...firstAnswer, text: 'ab' })));

    expect(rowRender.mock.calls.map(([id]) => id)).toEqual(['u1', 'a1', 'a1']);
  });
});
