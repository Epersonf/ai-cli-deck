// @vitest-environment jsdom
import type { IntegrationMessage } from '@deck/shared';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { integrationApi } from '../../shared/api/integrationApi';
import { IntegrationPane } from './IntegrationPane';

const message = (position: number, text: string): IntegrationMessage => ({
  t: 'user', id: `integration-general:${position}`, position, text, at: '2026-01-01T12:00:00.000Z',
  sender: position === 0 ? { id: 'n1', name: 'Muse', via: 'node' } : { id: 'owner', name: 'Owner', via: 'owner' }, mentions: [], replyTo: null,
});
const sent: IntegrationMessage[] = [message(0, 'ready?')];

vi.mock('../../shared/api/integrationApi', () => ({
  integrationApi: {
    list: vi.fn(async () => ({ chats: [] })),
    messages: vi.fn(async (_id: string, after: number) => ({ events: sent.filter((entry) => entry.position >= after), members: ['Muse'], nextAfter: sent.length, hasMore: false })),
    send: vi.fn(async (_id: string, text: string) => void sent.push(message(sent.length, text))),
  },
}));
vi.mock('../chat/MicButton', () => ({ MicButton: () => null }));

describe('a group on screen as a chat', () => {
  // An Android WebView answers these with a promise, which an effect must never hand back to React.
  beforeAll(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    Element.prototype.scrollIntoView = (() => Promise.resolve()) as unknown as Element['scrollIntoView'];
    Element.prototype.scrollTo = (() => Promise.resolve()) as unknown as Element['scrollTo'];
  });
  afterAll(() => vi.restoreAllMocks());

  it('keeps working while messages are sent and arrive', async () => {
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    await act(async () => root.render(<IntegrationPane chatId="integration-general" />));
    expect(host.querySelector('.chat-pane .chat-scroll')?.textContent).toContain('ready?');
    expect(host.querySelector('.modal')).toBeNull();
    for (const text of ['first', 'second']) {
      const field = host.querySelector('textarea') as HTMLTextAreaElement;
      await act(async () => {
        Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value')?.set?.call(field, text);
        field.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await act(async () => host.querySelector<HTMLButtonElement>('button.send')?.click());
    }
    expect(integrationApi.send).toHaveBeenCalledTimes(2);
    expect([...host.querySelectorAll('.msg.user .user-text')].map((entry) => entry.textContent)).toEqual(['first', 'second']);
    expect(host.querySelector('textarea')?.value).toBe('');
    await act(async () => root.unmount());
    host.remove();
  });
});
