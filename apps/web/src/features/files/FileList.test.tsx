// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { FileList } from './FileList';

vi.mock('../../shared/api/endpoints', () => ({ api: { tree: vi.fn(), entrySize: vi.fn() } }));

describe('FileList sizes', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    vi.mocked(api.tree).mockResolvedValue({
      entries: [
        { name: 'small.txt', path: 'small.txt', kind: 'file', ignored: false },
        { name: 'assets', path: 'assets', kind: 'dir', ignored: false },
      ],
    });
    vi.mocked(api.entrySize).mockImplementation(async (_id, path) => ({
      size: path === 'assets' ? 1048576 : 5,
    }));
  });

  it('renders rows first, then fills file and recursive folder sizes', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () =>
      root.render(
        <FileList
          sessionId="s1"
          dir=""
          prefs={{ hidden: false, ignored: false, extensions: true }}
          reloadKey={0}
          changes={{}}
          selected={null}
          onOpenDir={() => undefined}
          onOpenFile={() => undefined}
          onChanged={() => undefined}
        />,
      ),
    );
    expect(host.textContent).toContain('small.txt');
    expect(host.textContent).toContain('assets');
    expect(host.textContent).toContain('5 B');
    expect(host.textContent).toContain('1 MB');
    expect(api.entrySize).toHaveBeenCalledTimes(2);
    await act(async () => root.unmount());
  });
});
