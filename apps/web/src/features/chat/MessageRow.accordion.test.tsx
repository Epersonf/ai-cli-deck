// @vitest-environment jsdom
import { act, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it } from 'vitest';
import type { Block } from './blocks';
import { MessageRow } from './MessageRow';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const blocks: Block[] = [
  { kind: 'thinking', id: 'a', text: 'first', streaming: false },
  { kind: 'thinking', id: 'b', text: 'second', streaming: false },
];

function Rows() {
  const [open, setOpen] = useState<string | null>(null);
  return blocks.map((block) => (
    <MessageRow
      key={block.id}
      block={block}
      sessionId="s"
      busy={false}
      openToolId={open}
      toggleTool={(id) => setOpen((current) => (current === id ? null : id))}
    />
  ));
}

describe('MessageRow reasoning', () => {
  it('keeps a single collapsible open, shared with the commands', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    act(() => root.render(<Rows />));
    const details = (): boolean[] =>
      Array.from(host.querySelectorAll('details'), (item) => item.open);
    const click = (index: number): void =>
      act(() => host.querySelectorAll('summary')[index]?.click());
    click(0);
    expect(details()).toEqual([true, false]);
    click(1);
    expect(details()).toEqual([false, true]);
    click(1);
    expect(details()).toEqual([false, false]);
    act(() => root.unmount());
  });
});
