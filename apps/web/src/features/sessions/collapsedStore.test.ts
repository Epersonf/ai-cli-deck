// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { loadCollapsed } from './collapsedChats';
import { useCollapsed } from './collapsedStore';

beforeEach(() => {
  localStorage.clear();
  useCollapsed.setState({ ids: new Set() });
});

describe('collapsed chats', () => {
  it('folds and unfolds a chat', () => {
    useCollapsed.getState().toggle('a');
    expect(useCollapsed.getState().ids.has('a')).toBe(true);
    useCollapsed.getState().toggle('a');
    expect(useCollapsed.getState().ids.has('a')).toBe(false);
  });

  it('remembers the fold after a reload', () => {
    useCollapsed.getState().toggle('a');
    expect([...loadCollapsed()]).toEqual(['a']);
  });

  it('starts empty when the stored value is broken', () => {
    localStorage.setItem('deck-collapsed-chats', '{nope');
    expect(loadCollapsed().size).toBe(0);
  });
});
