// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { AgentTagPanel } from './AgentTagPanel';
import type { AgentTags } from './agentTags';

vi.mock('../../shared/api/endpoints', () => ({ api: { agentTags: vi.fn(), approveAgentTag: vi.fn(), revokeAgentTag: vi.fn() } }));

const approved: AgentTags = {
  scopes: ['read', 'files', 'send', 'create'],
  tags: [{ tag: 'tag:ai-client', scopes: ['read', 'send'], approvedAt: '2026-12-23T11:00:00Z', nodes: [{ id: 'nVM', name: 'cloud-vm', ip: '100.64.0.7', firstSeenAt: '2026-12-23T11:30:00Z' }] }],
};

async function mount(): Promise<HTMLElement> {
  const host = document.createElement('div');
  document.body.append(host);
  await act(async () => createRoot(host).render(<AgentTagPanel />));
  return host;
}
const click = (element: Element | null): Promise<void> => act(async () => void (element as HTMLElement).click());

describe('agent tag panel', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    document.body.innerHTML = '';
    vi.mocked(api.agentTags).mockResolvedValue(approved);
    vi.mocked(api.approveAgentTag).mockResolvedValue(undefined);
    vi.mocked(api.revokeAgentTag).mockResolvedValue(undefined);
  });

  it('lists each approved tag with its scopes and the name of every node that used it', async () => {
    const host = await mount();
    expect(host.textContent).toContain('tag:ai-client');
    expect(host.textContent).toContain('cloud-vm');
    expect(host.textContent).toContain('100.64.0.7');
    expect(host.textContent).toContain('read, send');
  });

  it('keeps the creation form out of the listing until the owner asks for it', async () => {
    const host = await mount();
    expect(host.querySelector('input[name="tag"]')).toBeNull();
    await click(host.querySelector('[data-action="add-tag"]'));
    expect(host.querySelector('input[name="tag"]')).not.toBeNull();
  });

  it('opens an existing tag with its scopes and saves the edited ACL', async () => {
    const host = await mount();
    await click(host.querySelector('[data-action="edit-tag"]'));
    expect((host.querySelector('input[name="tag"]') as HTMLInputElement).value).toBe('tag:ai-client');
    expect((host.querySelector('input[data-scope="read"]') as HTMLInputElement).checked).toBe(true);
    await click(host.querySelector('input[data-scope="files"]'));
    await click(host.querySelector('[data-action="save-tag"]'));
    expect(api.approveAgentTag).toHaveBeenCalledWith('tag:ai-client', ['read', 'send', 'files']);
  });

  it('approves a tag with the ticked scopes, closes the form and shows the new list', async () => {
    const host = await mount();
    await click(host.querySelector('[data-action="add-tag"]'));
    const input = host.querySelector('input[name="tag"]') as HTMLInputElement;
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'tag:new-agent');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    for (const checkbox of host.querySelectorAll<HTMLInputElement>('input[data-scope]:checked')) {
      if (checkbox.dataset.scope !== 'read') await click(checkbox);
    }
    await click(host.querySelector('[data-action="save-tag"]'));
    expect(api.approveAgentTag).toHaveBeenCalledWith('tag:new-agent', ['read']);
    expect(host.querySelector('input[name="tag"]')).toBeNull();
    expect(api.agentTags).toHaveBeenCalledTimes(2);
  });

  it('starts a new tag with every permission selected', async () => {
    const host = await mount();
    await click(host.querySelector('[data-action="add-tag"]'));
    expect([...host.querySelectorAll<HTMLInputElement>('input[data-scope]')].every((input) => input.checked)).toBe(true);
  });

  it('revokes a tag and drops it from the list at once', async () => {
    const host = await mount();
    await click(host.querySelector('[data-action="revoke-tag"]'));
    expect(api.revokeAgentTag).toHaveBeenCalledWith('tag:ai-client');
    expect(host.textContent).not.toContain('cloud-vm');
  });

  it('shows the reason when the server refuses', async () => {
    vi.mocked(api.approveAgentTag).mockRejectedValue(new Error('Not a valid Tailscale tag'));
    const host = await mount();
    await click(host.querySelector('[data-action="add-tag"]'));
    await click(host.querySelector('[data-action="save-tag"]'));
    expect(host.textContent).toContain('Not a valid Tailscale tag');
    expect(host.querySelector('input[name="tag"]')).not.toBeNull();
  });
});
