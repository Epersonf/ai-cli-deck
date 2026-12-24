// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { RevokeButton } from './RevokeButton';

describe('revoke button', () => {
  it('is an icon with a translated name and title, no visible word that could wrap', async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const onRevoke = vi.fn();
    const host = document.createElement('div');
    await act(async () => createRoot(host).render(<RevokeButton action="revoke-tag" onRevoke={onRevoke} />));
    const button = host.querySelector('button') as HTMLButtonElement;
    expect(button.textContent).toBe('');
    expect(button.querySelector('svg')).not.toBeNull();
    expect(button.getAttribute('aria-label')).toBeTruthy();
    expect(button.title).toBe(button.getAttribute('aria-label'));
    await act(async () => button.click());
    expect(onRevoke).toHaveBeenCalledTimes(1);
  });
});
