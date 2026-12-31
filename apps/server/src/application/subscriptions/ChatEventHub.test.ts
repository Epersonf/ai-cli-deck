import type { ChatEvent, Session } from '@deck/shared';
import { describe, expect, it, vi } from 'vitest';
import { EventBus } from '../../domain/events.js';
import { integrationKit } from '../../testing/integrationKit.js';
import { ChatEventHub } from './ChatEventHub.js';
import type { ChatSignal } from '../../domain/subscription/ChatSignal.js';

const session = { id: 's1', name: 'Build', archivedAt: null } as unknown as Session;

describe('the observer of chat events', () => {
  it('turns what happens to agent and integration chats into signals', async () => {
    const bus = new EventBus();
    const dispatch = vi.fn<(signal: ChatSignal) => Promise<void>>(async () => undefined);
    new ChatEventHub({ bus, sessions: { list: () => [session] }, label: () => 'Chat', dispatch }).start();
    bus.publish({ kind: 'chat', sessionId: 's1', event: { t: 'user', id: 'm1', text: 'go', attachments: [], at: 'x' } });
    bus.publish({ kind: 'chat', sessionId: 's1', event: { t: 'permission', id: 'p1', tool: 'Bash', input: {}, canAlways: false, reason: null } as ChatEvent });
    bus.publish({ kind: 'turn-done', sessionId: 's1', error: null, answer: 'done' });
    bus.publish({ kind: 'turn-done', sessionId: 's1', error: 'bad key', answer: '' });
    bus.publish({ kind: 'turn-stopped', sessionId: 's1' });
    bus.publish({ kind: 'session', session: { ...session, archivedAt: 'y' } });
    bus.publish({ kind: 'session', session: { ...session, archivedAt: 'y' } });
    bus.publish({ kind: 'removed', sessionId: 's1' });
    expect(dispatch.mock.calls.map(([signal]) => signal.event)).toEqual(['onReceiveMessage', 'onPermissionRequest', 'onFinish', 'onError', 'onStop', 'onArchive', 'onDelete']);
  });

  it('gets every change of an integration chat', async () => {
    const seen: string[] = [];
    const { chats } = await integrationKit(undefined, (signal) => seen.push(signal.event));
    const { id } = await chats.create('Group');
    await chats.post(id, { id: 'n1', name: 'Muse', via: 'node' }, 'hi');
    await chats.rename(id, 'New');
    await chats.archive(id, true);
    await chats.archive(id, false);
    await chats.remove(id);
    expect(seen).toEqual(['onCreate', 'onReceiveMessage', 'onRename', 'onArchive', 'onRestore', 'onDelete']);
  });
});
