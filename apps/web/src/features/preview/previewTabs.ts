import { PREVIEW_TABS_MAX } from '@deck/shared';

/**
 * A session's preview tabs. A tab is a page of the deck's own browser (shared by every device), or a frame:
 * the page shown natively through the preview proxy, local to this device. `n` names its page.
 */
export interface PreviewTabs {
  list: number[];
  active: number;
  /** The numbers in `list` that are frames, not browser pages. */
  frames: number[];
}

/** Frame tabs are numbered from here, so they never meet a browser tab number (1 to PREVIEW_TABS_MAX). */
export const FRAME_TAB_BASE = 101;

export type TabKind = 'browser' | 'frame';

export const firstTabs = (): PreviewTabs => ({ list: [1], active: 1, frames: [] });

export const isFrameTab = (tabs: PreviewTabs, n: number): boolean => tabs.frames.includes(n);

/** The numbers of the browser tabs, the ones the deck shares between devices. */
export const browserNumbers = (tabs: PreviewTabs): number[] =>
  tabs.list.filter((n) => !isFrameTab(tabs, n));

/** The tab being shown (the first one when `active` names none). */
export const activeTab = (tabs: PreviewTabs): number =>
  tabs.list.includes(tabs.active) ? tabs.active : (tabs.list[0] ?? 1);

/** The lowest number from `first` that no tab has. */
function freeNumber(list: readonly number[], first: number): number {
  let n = first;
  while (list.includes(n)) n += 1;
  return n;
}

/** A new tab next to the others, shown, with the lowest free number. Past the limit of its kind nothing changes. */
export function addTab(tabs: PreviewTabs, kind: TabKind = 'browser'): PreviewTabs {
  const frame = kind === 'frame';
  const same = frame ? tabs.frames.length : browserNumbers(tabs).length;
  if (same >= PREVIEW_TABS_MAX) return tabs;
  const n = freeNumber(tabs.list, frame ? FRAME_TAB_BASE : 1);
  return { list: [...tabs.list, n], active: n, frames: frame ? [...tabs.frames, n] : tabs.frames };
}

/** Closes a tab (the last one is replaced by an empty tab). The tab before it, or the first, is shown when it was the active one. */
export function closeTab(tabs: PreviewTabs, n: number): PreviewTabs {
  const index = tabs.list.indexOf(n);
  if (index < 0) return tabs;
  if (tabs.list.length <= 1) return firstTabs();
  const list = tabs.list.filter((tab) => tab !== n);
  const frames = tabs.frames.filter((tab) => tab !== n);
  if (tabs.active !== n) return { ...tabs, list, frames };
  return { list, frames, active: list[Math.max(0, index - 1)] ?? list[0] ?? 1 };
}

/**
 * The browser tabs the deck says every device shares, next to this device's own frame tabs. Never empty, and
 * `active` always names a tab that exists.
 */
export function withBrowserTabs(tabs: PreviewTabs, numbers: readonly number[]): PreviewTabs {
  const browser = [...new Set(numbers)].sort((a, b) => a - b);
  const list = [...browser, ...tabs.frames];
  if (list.length === 0) return firstTabs();
  return {
    list,
    frames: tabs.frames,
    active: list.includes(tabs.active) ? tabs.active : (list[0] ?? 1),
  };
}
