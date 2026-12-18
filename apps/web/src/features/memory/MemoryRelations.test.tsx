// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { MemoryEntry } from '@deck/shared';
import { memoryApi } from '../../shared/api/memoryApi';
import { MemoryRelations } from './MemoryRelations';

vi.mock('../../shared/api/memoryApi', () => ({ memoryApi: { related: vi.fn() } }));

const entry = (id: string, title: string): MemoryEntry => ({
  id, title, body: '', scope: 'global', profileId: null, folderId: null,
  enabled: true, source: 'user', importedFrom: null, createdAt: '', updatedAt: '',
});

describe('memory relations', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    vi.mocked(memoryApi.related).mockResolvedValue([{ entry: entry('linked', 'Related note'), relation: 'linked' }]);
  });

  it('opens a related note when selected', async () => {
    const onOpen = vi.fn();
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(
      <MemoryRelations note={entry('source', 'Source')} profileId={null} onOpen={onOpen} />,
    ));
    expect(memoryApi.related).toHaveBeenCalledWith('source', 'global');
    await act(async () => host.querySelector('button')?.click());
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: 'linked' }));
    await act(async () => root.unmount());
  });
});
