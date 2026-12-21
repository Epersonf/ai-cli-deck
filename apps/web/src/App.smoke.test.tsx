// @vitest-environment jsdom
import { act } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { $, click, mount, setWide, useSmokeApp } from './testing/smokeHarness';

vi.setConfig({ testTimeout: 60_000, hookTimeout: 60_000 });

useSmokeApp();

/** Opens a profile from the drawer's first level by its name. */
const openProfile = (name: string): void =>
  click(
    [...document.querySelectorAll('.profile-row')].find(
      (row) => row.querySelector('h3')?.textContent === name,
    ) ?? null,
  );

/** Types into a (React-controlled) input the way a user would. */
function typeInto(input: Element | null, text: string): void {
  const field = input as HTMLInputElement;
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  act(() => {
    setter?.call(field, text);
    field.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

describe('App smoke', () => {
  it('shows the active session name in the top bar, with no tab strip', async () => {
    await mount();
    expect($('.tabs')).toBeNull();
    // The newest session comes first (beta was created after alpha) and is the one that opens.
    expect($('.current-name')?.textContent).toBe('Claude Code · beta');
  });

  it('opens the drawer, jumps to a session and supports Alt+number', async () => {
    await mount();
    click($('button[aria-label="All chats"]'));
    expect($('.drawer')).not.toBeNull();
    openProfile('Claude Code');
    expect(document.querySelectorAll('.session-row')).toHaveLength(2);
    click(document.querySelectorAll('.session-row')[1] ?? null);
    expect($('.drawer')).toBeNull();
    expect($('.current-name')?.textContent).toBe('Claude Code · alpha');
    act(
      () =>
        void window.dispatchEvent(
          new KeyboardEvent('keydown', { code: 'Digit1', altKey: true, bubbles: true }),
        ),
    );
    expect($('.current-name')?.textContent).toBe('Claude Code · beta');
  });

  it('toggles the desktop session sidebar beside the workspace', async () => {
    setWide(true);
    await mount();
    click($('button[aria-label="All chats"]'));
    expect($('.desktop-session-sidebar')).not.toBeNull();
    expect($('.workspace')?.parentElement?.className).toBe('app-body');
    click($('button[aria-label="All chats"]'));
    expect($('.desktop-session-sidebar')).toBeNull();
    click($('button[aria-label="All chats"]'));
    click(document.querySelector('.session-row'));
    expect($('.desktop-session-sidebar')).not.toBeNull();
  });

  it('places Archived beside Memory under New profile', async () => {
    await mount();
    click($('button[aria-label="All chats"]'));
    click($('.drawer-back'));
    expect(
      [...document.querySelectorAll('.drawer-action-row button')].map(
        (button) => button.textContent,
      ),
    ).toEqual(['Memory', 'Archived']);
  });

  it("opens on the profile of the terminal you are in, and 'back' lists all profiles", async () => {
    await mount();
    click($('button[aria-label="All chats"]'));
    expect($('.profile-head h3')?.textContent).toBe('Claude Code');
    expect(document.querySelectorAll('.session-row')).toHaveLength(2);
    click($('.drawer-back'));
    expect(document.querySelectorAll('.profile-row')).toHaveLength(2);
  });

  it('shows profiles first, with add, rename and delete on the ones you made', async () => {
    await mount();
    click($('button[aria-label="All chats"]'));
    click($('.drawer-back')); // the drawer opens on the active terminal's profile
    expect([...document.querySelectorAll('.profile-row h3')].map((h) => h.textContent)).toEqual([
      'Work',
      'Claude Code',
    ]);
    expect(document.querySelectorAll('.session-row')).toHaveLength(0);
    const rowMenu = (index: number): string[] => {
      const kebabs = document.querySelectorAll('.session-list button[aria-label="More actions"]');
      click(kebabs[index] ?? null);
      const labels = [...document.querySelectorAll('.menu-pop button')].map((b) => b.textContent);
      click($('.menu-backdrop'));
      return labels as string[];
    };
    expect(rowMenu(0)).toEqual(['New chat in this profile', 'Memory', 'Rename', 'Delete profile']);
    expect(rowMenu(1)).toEqual(['New chat in this profile', 'Memory']);
    openProfile('Work');
    expect($('.drawer')?.textContent).toContain('No chats yet.');
    click($('.drawer-back'));
    expect(document.querySelectorAll('.profile-row')).toHaveLength(2);
  });

  it('searches profiles, and finds chats by name from the profile list', async () => {
    await mount();
    click($('button[aria-label="All chats"]'));
    click($('.drawer-back')); // the drawer opens on the active terminal's profile
    typeInto($('.drawer-search'), 'wor');
    expect([...document.querySelectorAll('.profile-row h3')].map((h) => h.textContent)).toEqual([
      'Work',
    ]);
    expect(document.querySelectorAll('.session-row')).toHaveLength(0);
    typeInto($('.drawer-search'), 'beta');
    expect(document.querySelectorAll('.profile-row')).toHaveLength(0);
    expect(document.querySelectorAll('.session-row')).toHaveLength(1);
    typeInto($('.drawer-search'), 'zzz');
    expect($('.drawer')?.textContent).toContain('Nothing found.');
  });

  it('opens archived chats from the sidebar while a profile is open', async () => {
    await mount();
    click($('button[aria-label="All chats"]'));
    openProfile('Work');
    const archived = $('.drawer-archived-button');
    expect(archived).not.toBeNull();
    click(archived);
    expect($('.archived-heading')?.textContent).toContain('Archived');
  });

  it('lists archived root and child chats from every profile', async () => {
    const { useSessions } = await import('./features/sessions/sessionsStore');
    const { makeSession } = await import('./testing/fixtures');
    const all = [
      { ...makeSession('s1', '/work/a', 'claude'), archivedAt: '2026-01-01T00:00:00Z' },
      { ...makeSession('s2', '/work/b', 'codex'), archivedAt: '2026-01-02T00:00:00Z', parentId: 'root' },
    ];
    useSessions.setState({ sessions: all });
    vi.stubGlobal('fetch', async (url: string) => {
      if (url === '/api/sessions') return new Response(JSON.stringify(all));
      const { fakeApi } = await import('./testing/fixtures');
      return fakeApi(url);
    });
    await mount();
    await act(async () => { await useSessions.getState().refresh(); });
    click($('button[aria-label="All chats"]'));
    click($('.drawer-back'));
    click(document.querySelector('.drawer-action-row button:last-child'));
    expect(document.querySelectorAll('.session-row')).toHaveLength(2);
  });

  it('searches the terminals of one profile by name', async () => {
    await mount();
    click($('button[aria-label="All chats"]'));
    openProfile('Claude Code');
    typeInto($('.drawer-search'), 'alpha');
    expect(document.querySelectorAll('.session-row')).toHaveLength(1);
    expect($('.session-row')?.textContent).toContain('alpha');
    typeInto($('.drawer-search'), '');
    expect(document.querySelectorAll('.session-row')).toHaveLength(2);
  });
});
