// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { FilesPanel } from './FilesPanel';

vi.mock('../../shared/api/endpoints', () => ({
  api: {
    git: vi.fn(),
    tree: vi.fn(),
    entrySize: vi.fn(),
  },
}));

const render = async (root: Root, visible: boolean): Promise<void> =>
  act(async () => root.render(<FilesPanel sessionId="s1" visible={visible} />));

describe('FilesPanel requests', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    vi.clearAllMocks();
    vi.mocked(api.git).mockResolvedValue({ isRepo: false, branch: null, changes: [] });
    vi.mocked(api.tree).mockResolvedValue({ entries: [] });
  });

  it('asks the server for nothing while the panel is hidden', async () => {
    const root = createRoot(document.createElement('div'));
    await render(root, false);
    expect(api.git).not.toHaveBeenCalled();
    expect(api.tree).not.toHaveBeenCalled();
    await act(async () => root.unmount());
  });

  it('loads the folder and git state once the panel is shown', async () => {
    const root = createRoot(document.createElement('div'));
    await render(root, false);
    await render(root, true);
    expect(api.git).toHaveBeenCalledTimes(1);
    expect(api.tree).toHaveBeenCalledTimes(1);
    await act(async () => root.unmount());
  });
});
