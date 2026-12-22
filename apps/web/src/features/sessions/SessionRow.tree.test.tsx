// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { makeSession } from '../../testing/fixtures';
import { SessionRow } from './SessionRow';
import { useSessions } from './sessionsStore';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('release from the chat tree', () => {
  const host = document.createElement('div');
  document.body.append(host);
  afterEach(() => host.replaceChildren());

  function menuOf(treeParentId: string | null) {
    const session = { ...makeSession('s2', '/work/b'), treeParentId };
    const root = createRoot(host);
    act(() =>
      root.render(<SessionRow session={session} index={0} active={false} onPick={vi.fn()} />),
    );
    act(() => host.querySelector<HTMLElement>('[aria-haspopup]')?.click());
    return [...document.querySelectorAll('[role="menuitem"]')].map((el) => el.textContent);
  }

  it('offers the item only to a chat that has a parent', () => {
    expect(menuOf('s1')).toContain('Release from the tree');
  });

  it('hides the item for a top-level chat', () => {
    expect(menuOf(null)).not.toContain('Release from the tree');
  });

  it('asks the server and shows the chat as top level at once', async () => {
    const freed = { ...makeSession('s2', '/work/b'), treeParentId: null };
    const call = vi.spyOn(api, 'freeSessionFromTree').mockResolvedValue(freed);
    useSessions.setState({ sessions: [{ ...freed, treeParentId: 's1' }] });
    await useSessions.getState().freeFromTree('s2');
    expect(call).toHaveBeenCalledWith('s2');
    expect(useSessions.getState().sessions[0]?.treeParentId).toBeNull();
  });
});
