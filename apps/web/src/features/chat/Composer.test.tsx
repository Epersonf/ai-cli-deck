// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useChats } from './chatStore';
import { Composer } from './Composer';
import { useDraft } from './draftStore';
import { useQueue } from './queueStore';

const { rowRender } = vi.hoisted(() => ({ rowRender: vi.fn() }));
vi.mock('./ComposerRow', () => ({ ComposerRow: vi.fn(() => (rowRender(), null)) }));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const host = document.createElement('div');
let unmount = (): void => {};

afterEach(() => {
  unmount();
  host.replaceChildren();
  rowRender.mockClear();
  useChats.setState({ byId: {} });
  useDraft.setState({ byId: {} });
  useQueue.setState({ byId: {} });
});

describe('composer responsiveness', () => {
  it('does not rerender the input for streamed answer updates', () => {
    const root = createRoot(host);
    function Parent() {
      useChats((state) => state.byId.test?.blocks);
      return <Composer sessionId="test" busy visible />;
    }

    act(() => root.render(<Parent />));
    unmount = () => act(() => root.unmount());
    const renders = rowRender.mock.calls.length;

    act(() => useChats.getState().delta('test', { id: 'answer', kind: 'text', text: 'token' }));

    expect(rowRender).toHaveBeenCalledTimes(renders);
  });
});
