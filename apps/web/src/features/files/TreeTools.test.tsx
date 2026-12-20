// @vitest-environment jsdom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../../shared/i18n/store', () => ({ useT: () => (key: string) => key }));
import { TreeTools } from './TreeTools';

describe('TreeTools Git button', () => {
  it('shows only for a git repository and opens its review pane', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    const onGit = vi.fn();
    const props = {
      busy: false,
      canDelete: false,
      onRefresh: vi.fn(),
      onTransfer: vi.fn(),
      onOptions: vi.fn(),
      onDelete: vi.fn(),
      onGit,
      isRepo: false,
    };
    act(() => root.render(createElement(TreeTools, props)));
    expect(host.querySelector('[aria-label="nav.changes"]')).toBeNull();
    act(() => root.render(createElement(TreeTools, { ...props, isRepo: true })));
    const git = host.querySelector<HTMLButtonElement>('[aria-label="nav.changes"]');
    expect(git).not.toBeNull();
    act(() => git?.click());
    expect(onGit).toHaveBeenCalledOnce();
    act(() => root.unmount());
  });
});
