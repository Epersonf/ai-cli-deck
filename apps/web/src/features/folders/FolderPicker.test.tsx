// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FolderPicker } from './FolderPicker';

vi.mock('./useDirs', () => ({
  useDirs: () => ({
    listing: { parent: null, home: '/root', roots: [], path: '/root', dirs: [] },
    error: null,
    loading: false,
    go: vi.fn(),
  }),
}));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => window.localStorage.clear());

describe('folder picker recent paths', () => {
  it('keeps long recent paths in their own bounded list', () => {
    window.localStorage.setItem(
      'deck-recent-cwds:local',
      JSON.stringify(['/root/workspace/personal/a-very-long-folder-name-that-overflows']),
    );
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    act(() => root.render(<FolderPicker start="/root" onPick={() => undefined} onClose={() => undefined} />));

    const paths = host.querySelector('.folder-recent-list');
    expect(paths).not.toBeNull();
    expect(paths?.querySelector('button')?.textContent).toContain('a-very-long-folder-name');
    act(() => root.unmount());
    host.remove();
  });
});
