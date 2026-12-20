// @vitest-environment jsdom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useConfirm } from '../confirm/confirmStore';
import { useSessions } from './sessionsStore';
import { useSessionSelection } from './sessionSelectionStore';
import { SessionSelectionToolbar } from './SessionSelectionToolbar';

describe('SessionSelectionToolbar', () => {
  afterEach(() => {
    useConfirm.setState({ request: null });
    useSessionSelection.setState({ ids: [], anchorId: null });
  });

  it('confirms then deletes every selected chat', async () => {
    const remove = vi.fn(async (_id: string) => undefined);
    const refresh = vi.fn(async () => undefined);
    useSessions.setState({ remove, refresh });
    useSessionSelection.setState({ ids: ['one', 'two'], anchorId: 'one' });
    const host = document.createElement('div');
    const root = createRoot(host);
    act(() => root.render(createElement(SessionSelectionToolbar)));
    act(() => host.querySelector<HTMLButtonElement>('.danger')?.click());
    const confirmation = useConfirm.getState().request;
    expect(confirmation?.danger).toBe(true);
    expect(remove).not.toHaveBeenCalled();
    await act(async () => {
      confirmation?.onConfirm();
      await Promise.resolve();
    });
    expect(remove.mock.calls.map(([id]) => id)).toEqual(['one', 'two']);
    expect(refresh).toHaveBeenCalledOnce();
    act(() => root.unmount());
  });
});
