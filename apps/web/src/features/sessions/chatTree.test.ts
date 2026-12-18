import { describe, expect, it } from 'vitest';
import { makeSession } from '../../testing/fixtures';
import { chatTree } from './chatTree';

const of = (id: string, treeParentId: string | null = null) => ({
  ...makeSession(id, `/${id}`),
  treeParentId,
});
const list = [of('s1'), of('s2', 's1'), of('s3', 's2'), of('s4'), of('s5', 's1')];
const show = (collapsed: string[] = [], active: string | null = null) =>
  chatTree(list, new Set(collapsed), active).map((r) => `${r.depth}:${r.session.id}`);

describe('chatTree', () => {
  it('lists each chat after its parent, children indented by depth', () =>
    expect(show()).toEqual(['0:s1', '1:s2', '2:s3', '1:s5', '0:s4']));

  it('places side chats under their parent session', () => {
    const rows = chatTree(
      [
        { ...of('parent'), parentId: null },
        { ...of('side'), parentId: 'parent' },
      ],
      new Set(),
      null,
    );
    expect(rows.map((row) => `${row.depth}:${row.session.id}`)).toEqual(['0:parent', '1:side']);
    expect(rows[0]?.kids).toBe(1);
  });

  it('counts the direct children', () => {
    const rows = chatTree(list, new Set(), null);
    expect(rows.map((r) => r.kids)).toEqual([2, 1, 0, 0, 0]);
  });

  it('hides everything under a collapsed chat', () =>
    expect(show(['s1'])).toEqual(['0:s1', '0:s4']));

  it('marks the collapsed chat', () =>
    expect(chatTree(list, new Set(['s1']), null)[0]?.collapsed).toBe(true));

  it('keeps the open chat visible inside a collapsed parent', () => {
    expect(show(['s1', 's2'], 's3')).toEqual(['0:s1', '1:s2', '2:s3', '1:s5', '0:s4']);
    expect(chatTree(list, new Set(['s1']), 's3')[0]?.collapsed).toBe(false);
  });

  it('treats a chat whose parent is not in the list as top level', () => {
    const rows = chatTree([of('a', 'gone'), of('b', 'a')], new Set(), null);
    expect(rows.map((r) => `${r.depth}:${r.session.id}`)).toEqual(['0:a', '1:b']);
  });

  it('survives a saved loop without repeating chats', () => {
    const rows = chatTree([of('a', 'b'), of('b', 'a'), of('c')], new Set(), null);
    expect(rows.map((r) => r.session.id)).toEqual(['c']);
  });
});
