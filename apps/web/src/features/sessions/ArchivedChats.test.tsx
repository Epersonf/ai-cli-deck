// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { makeSession } from '../../testing/fixtures';
import { ArchivedChats } from './ArchivedChats';

vi.mock('./SessionRow', () => ({ SessionRow: ({ session }: { session: { id: string; name: string } }) => <span data-testid="row">{session.name}</span> }));

const named = (id: string, name: string) => ({ ...makeSession(id, '/work', 'codex'), name, archivedAt: '2026-12-22T00:00:00.000Z' });

describe('archived chats search', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('filters the archived list as you type, ignoring case and accents', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<ArchivedChats sessions={[named('a', 'Revisão trimestral'), named('b', 'Build fix')]} activeId={null} onPick={() => undefined} />));
    expect(host.querySelectorAll('[data-testid="row"]')).toHaveLength(2);
    const input = host.querySelector<HTMLInputElement>('[data-testid="archived-search"]');
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(input, 'REVISAO');
      input?.dispatchEvent(new Event('input', { bubbles: true }));
    });
    const rows = [...host.querySelectorAll('[data-testid="row"]')].map((row) => row.textContent);
    expect(rows).toEqual(['Revisão trimestral']);
    await act(async () => root.unmount());
  });
});
