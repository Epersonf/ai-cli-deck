// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IntegrationSection } from './IntegrationSection';
import { useIntegration } from './integrationStore';
import { mentionMatches } from './mentionMatches';

vi.mock('../../shared/api/integrationApi', () => ({ integrationApi: { list: vi.fn(() => new Promise(() => undefined)) } }));

const chat = { id: 'integration-1', title: 'Muse and Duet', createdAt: 'x', lastMessageAt: null, archived: false, eventCount: 0 };
describe('the integration profile', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('shows up, under a divider, only when there is a chat between integrated clients', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<IntegrationSection onOpen={() => undefined} />));
    expect(host.innerHTML).toBe('');
    await act(async () => useIntegration.setState({ chats: [chat] }));
    expect(host.querySelector('hr')).not.toBeNull();
    expect(host.querySelector('button')?.textContent).toContain('1');
    await act(async () => root.unmount());
  });

  it('offers the integrated clients while an @ name is being typed', () => {
    const members = ['Muse', 'Claude Duet'];
    expect(mentionMatches('hi @', members)).toEqual(members);
    expect(mentionMatches('hi @claude d', members)).toEqual(['Claude Duet']);
    expect(mentionMatches('hi @Muse ', members)).toEqual([]);
    expect(mentionMatches('mail me@', members)).toEqual([]);
  });
});
