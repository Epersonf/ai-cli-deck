// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import { ToolCard } from './ToolCard';
import { MessageList } from './MessageList';
import { summarize } from './toolInfo';
import { applyEvent, type Block } from './blocks';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
let dispose = (): void => {};
afterEach(() => dispose());

describe('web activity cards', () => {
  it('shows the missing-details explanation for previously saved blank queries', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    dispose = () => act(() => root.unmount());
    act(() =>
      root.render(
        <ToolCard
          block={{ kind: 'tool', id: 'w', name: 'web_search', input: { query: '' }, result: null }}
          open={false}
          onToggle={() => undefined}
        />,
      ),
    );
    expect(host.textContent).toContain('Search terms not reported by Codex');
  });
  it('lists multiple queries and updates a card in place without losing its result', () => {
    const first = applyEvent([], { t: 'tool', id: 'w', name: 'web_search', input: {} });
    const done = applyEvent(first, { t: 'tool-result', id: 'w', output: '', isError: false });
    const updated = applyEvent(done, {
      t: 'tool',
      id: 'w',
      name: 'web_search',
      input: { queries: ['first', 'second'] },
    });
    expect(updated).toHaveLength(1);
    const block = updated[0];
    if (block?.kind !== 'tool') throw new Error('Missing tool block');
    expect(block.result?.isError).toBe(false);
    expect(summarize(block.name, block.input).title).toBe('first second');
  });

  it('keeps only one Apply patch or Shell card open at a time', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    dispose = () => act(() => root.unmount());
    act(() =>
      root.render(
        <MessageList
          sessionId="s1"
          visible
          blocks={[
            { kind: 'tool', id: 'patch', name: 'apply_patch', input: { patch: 'diff' }, result: null },
            { kind: 'tool', id: 'shell', name: 'Shell', input: { command: 'pwd' }, result: null },
          ]}
          busy={false}
          empty={null}
          older={{ more: false, loading: false, load: () => undefined }}
        />,
      ),
    );
    const heads = (): NodeListOf<HTMLButtonElement> => host.querySelectorAll('.tool-head');
    act(() => heads()[0]?.click());
    expect(host.querySelectorAll('.tool-body')).toHaveLength(1);
    act(() => heads()[1]?.click());
    expect(host.querySelectorAll('.tool-body')).toHaveLength(1);
    expect(host.textContent).toContain('pwd');
  });

  it('scrolls to the newest message when a hidden chat becomes visible', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    dispose = () => act(() => root.unmount());
    let visible = false;
    const blocks: Block[] = [{ kind: 'user', id: 'u1', text: 'latest', attachments: [] }];
    const list = () => (
      <MessageList
        sessionId="s1"
        visible={visible}
        blocks={blocks}
        busy={false}
        empty={null}
        older={{ more: false, loading: false, load: () => undefined }}
      />
    );
    act(() => root.render(list()));
    const scroll = host.querySelector('.chat-scroll') as HTMLDivElement;
    Object.defineProperty(scroll, 'scrollHeight', { configurable: true, get: () => (visible ? 1000 : 0) });
    Object.defineProperty(scroll, 'clientHeight', { configurable: true, value: 200 });
    expect(scroll.scrollTop).toBe(0);
    visible = true;
    act(() => root.render(list()));
    expect(scroll.scrollTop).toBe(1000);
  });
});
