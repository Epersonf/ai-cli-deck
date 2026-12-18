import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../../shared/i18n/store', () => ({
  useT: () => (key: string, params?: { name?: string }) =>
    key === 'chat.message.openOrigin' ? `Open source chat: ${params?.name ?? ''}` : key,
}));
vi.mock('./connection', () => ({ sendChat: vi.fn() }));
vi.mock('../sessions/sessionsStore', () => ({
  useSessions: { getState: () => ({ sessions: [], refresh: vi.fn(), select: vi.fn() }) },
}));
vi.mock('../../shared/api/base', () => ({ PEER_ID: null }));
vi.mock('../devices/networkStore', () => ({ useNetwork: { getState: () => ({ status: { id: 'here' } }) } }));

import { UserMessage } from './UserMessage';

describe('UserMessage', () => {
  it('marks relayed messages, shows their call time, and links to the sender chat', () => {
    const markup = renderToStaticMarkup(createElement(UserMessage, {
      sessionId: 'target', id: 'message', text: 'Please inspect this', attachments: [],
      at: '2026-12-16T10:15:00.000Z',
      origin: {
        sessionId: 'orchestrator', name: 'Orchestrator', calledAt: '2026-12-16T10:14:59.000Z',
        deviceId: 'pc', deviceName: 'Work PC',
      },
      busy: true,
    }));
    expect(markup).toContain('chat.message.relayed');
    expect(markup).toContain('Open source chat: Orchestrator · Work PC');
    expect(markup).toContain('dateTime="2026-12-16T10:14:59.000Z"');
  });
});
