import { PREVIEW_TABS_MAX } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import {
  activeTab,
  addTab,
  browserNumbers,
  closeTab,
  firstTabs,
  FRAME_TAB_BASE,
  isFrameTab,
  withBrowserTabs,
} from './previewTabs';

describe('preview tabs', () => {
  it('starts with one tab', () => {
    expect(firstTabs()).toEqual({ list: [1], active: 1, frames: [] });
  });

  it('adds a tab, shows it, and gives it the lowest free number', () => {
    const three = addTab(addTab(firstTabs()));
    expect(three).toEqual({ list: [1, 2, 3], active: 3, frames: [] });
    expect(addTab(closeTab(three, 2)).list).toEqual([1, 3, 2]);
  });

  it('stops adding at the limit', () => {
    let tabs = firstTabs();
    for (let i = 0; i < PREVIEW_TABS_MAX + 3; i += 1) tabs = addTab(tabs);
    expect(tabs.list).toHaveLength(PREVIEW_TABS_MAX);
  });

  it('closes a tab and shows its neighbour, but never the last tab', () => {
    const tabs = addTab(addTab(firstTabs())); // 1, 2, 3 (3 shown)
    expect(closeTab(tabs, 3).active).toBe(2);
    expect(closeTab({ ...tabs, active: 1 }, 3).active).toBe(1);
    expect(closeTab(firstTabs(), 1).list).toEqual([1]);
    expect(activeTab(closeTab(tabs, 99))).toBe(3);
  });
});

describe('shared browser tabs', () => {
  it('follows the numbers the deck shares', () => {
    expect(withBrowserTabs({ list: [1], active: 1, frames: [] }, [3, 2, 3])).toEqual({
      list: [2, 3],
      active: 2,
      frames: [],
    });
  });

  it('never ends up empty', () => {
    expect(withBrowserTabs({ list: [2], active: 2, frames: [] }, [])).toEqual(firstTabs());
  });
});

describe('frame tabs', () => {
  it('adds a frame tab apart from the browser tabs, numbered from the base', () => {
    const tabs = addTab(addTab(firstTabs(), 'frame'), 'frame');
    expect(tabs.frames).toEqual([FRAME_TAB_BASE, FRAME_TAB_BASE + 1]);
    expect(tabs.list).toEqual([1, FRAME_TAB_BASE, FRAME_TAB_BASE + 1]);
    expect(isFrameTab(tabs, FRAME_TAB_BASE)).toBe(true);
    expect(isFrameTab(tabs, 1)).toBe(false);
  });

  it('counts the limit of each kind of tab apart', () => {
    let tabs = firstTabs();
    for (let i = 0; i < PREVIEW_TABS_MAX + 2; i += 1) tabs = addTab(tabs, 'frame');
    expect(tabs.frames).toHaveLength(PREVIEW_TABS_MAX);
    expect(addTab(tabs).list).toContain(2);
  });

  it('shares only the browser tabs, and keeps its own frame tabs when the deck lists them', () => {
    const tabs = addTab(firstTabs(), 'frame');
    expect(browserNumbers(tabs)).toEqual([1]);
    expect(withBrowserTabs(tabs, [1, 2])).toEqual({
      list: [1, 2, FRAME_TAB_BASE],
      active: FRAME_TAB_BASE,
      frames: [FRAME_TAB_BASE],
    });
  });

  it('closes a frame tab without touching the others', () => {
    const tabs = addTab(firstTabs(), 'frame');
    expect(closeTab(tabs, FRAME_TAB_BASE)).toEqual(firstTabs());
  });
});
