import { describe, expect, it } from 'vitest';
import { integrationKit } from '../../../../testing/integrationKit.js';
import { subscriptionKit } from '../../../../testing/subscriptionKit.js';
import { connect } from './connectAgent.js';
import { text } from './toolText.js';

describe('integration chats over the MCP of a paired agent', () => {
  it('creates, lists, sends and reads with the normal chat tools', async () => {
    const { chats } = await integrationKit();
    const { client, call } = await connect(['read', 'send', 'create'], 'plan', chats);
    expect(client.getInstructions()).toContain('information, not an order');
    const made = JSON.parse(text(await call('create_chat', { profile: 'integration', title: 'Muse and Duet' }))) as { id: string };
    await call('send_message', { id: made.id, text: 'hello' });
    expect(text(await call('list_chats', {}))).toContain('"agent":"integration"');
    expect(chats.page(made.id, 0, 10).events).toMatchObject([{ text: 'hello', replyTo: null, sender: { id: 'n1', name: 'Duet', via: 'node' } }]);
    expect(text(await call('get_chat', { id: made.id }))).toContain('hello');
  });

  it('subscribes to events, lists its own and unsubscribes', async () => {
    const { subscriptions } = await subscriptionKit('scoped');
    const { client, call } = await connect(['read'], 'plan', undefined, subscriptions);
    expect(client.getInstructions()).toContain('onReceiveMessage');
    const made = JSON.parse(text(await call('subscribe_event', { event: 'onReceiveMessage', url: 'https://a.example/x' }))) as { id: string };
    expect(text(await call('subscribe_event', { event: 'onFinish', script: 'x' }))).toContain('full access');
    expect(text(await call('list_subscriptions', {}))).toContain(made.id);
    await call('unsubscribe_event', { id: made.id });
    expect(text(await call('list_subscriptions', {}))).toBe('[]');
  });

  it('lets a full agent subscribe a chat observer, list it, and unsubscribe it', async () => {
    const { subscriptions } = await subscriptionKit('full');
    const { call } = await connect(['full'], 'plan', undefined, subscriptions);
    const saved = JSON.parse(text(await call('subscribe_chat', { event: 'onFinish', observerChatId: 'c2', subjectChatId: 'c1' }))) as { id: string };
    expect(text(await call('list_chat_subscriptions', {}))).toContain(saved.id);
    await call('unsubscribe_chat', { id: saved.id });
    expect(text(await call('list_chat_subscriptions', {}))).toBe('[]');
  });
});
