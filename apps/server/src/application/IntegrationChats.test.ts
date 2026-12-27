import { GENERAL_CHAT_ID, INTEGRATION_LIMITS, type IntegrationSender } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { integrationKit } from '../testing/integrationKit.js';

const muse: IntegrationSender = { id: 'n1', name: 'Muse', via: 'node' };

describe('integration chats', () => {
  it('keeps chats and messages across a restart, read a page at a time', async () => {
    const { chats, reopen } = await integrationKit();
    const { id } = await chats.create('  Muse and Duet ');
    await chats.post(id, muse, 'first');
    await chats.post(id, muse, 'second');
    const after = await reopen();
    expect(after.list()).toMatchObject([{ id, title: 'Muse and Duet', messageCount: 2 }]);
    expect(after.page(id, 1, 10)).toMatchObject({ eventCount: 2, nextAfter: 2, hasMore: false, events: [{ t: 'user', position: 1, text: 'second', sender: muse }] });
    expect(after.page(id, undefined, 1).events).toMatchObject([{ text: 'second' }]);
    expect(after.page(id, 0, 1)).toMatchObject({ nextAfter: 1, hasMore: true });
  });

  it('refuses messages that are too long, too many, or sent to an archived or missing chat', async () => {
    let clock = 0;
    const { chats } = await integrationKit(() => clock);
    const { id } = await chats.create('Limits');
    await expect(chats.post(id, muse, 'x'.repeat(INTEGRATION_LIMITS.text + 1))).rejects.toThrow('characters');
    for (let sent = 0; sent < INTEGRATION_LIMITS.perMinute; sent += 1) await chats.post(id, muse, 'hi');
    await expect(chats.post(id, muse, 'one more')).rejects.toThrow('Too many messages');
    clock += 60_000;
    await chats.post(id, muse, 'a minute later');
    await chats.archive(id, true);
    await expect(chats.post(id, muse, 'hi')).rejects.toThrow('archived');
    await expect(chats.post('integration-none', muse, 'hi')).rejects.toThrow('not found');
  });

  it('renames, archives, restores and deletes a chat with its messages', async () => {
    const { chats, reopen } = await integrationKit();
    const { id } = await chats.create('Old');
    await chats.post(id, muse, 'hi');
    expect(await chats.rename(id, 'New')).toMatchObject({ title: 'New', messageCount: 1 });
    expect((await chats.archive(id, true)).archivedAt).not.toBeNull();
    expect((await chats.archive(id, false)).archivedAt).toBeNull();
    await chats.remove(id);
    expect((await reopen()).list()).toEqual([]);
    await expect(chats.create('   ')).rejects.toThrow('title');
  });

  it('tags the members named with @ and quotes the message being answered', async () => {
    const { chats } = await integrationKit();
    const { id } = await chats.create('Group');
    await chats.post(id, muse, 'ready?');
    const answer = await chats.post(id, { id: 'owner', name: 'Owner', via: 'owner' }, '@muse go, not @nobody', `${id}:0`);
    expect(answer).toMatchObject({ mentions: ['Muse'], replyTo: { id: `${id}:0`, author: 'Muse', excerpt: 'ready?' } });
    expect(chats.page(id, 1, 1)).toMatchObject({ members: ['Muse'], events: [{ mentions: ['Muse'] }] });
    await expect(chats.post(id, muse, 'x', 'integration-other:0')).rejects.toThrow('No message');
  });

  it('always has the general group, listed first, that cannot be renamed, archived or deleted', async () => {
    let clock = 0;
    const { chats } = await integrationKit(() => (clock += 1000));
    await chats.ensureGeneral();
    await chats.ensureGeneral();
    const themed = await chats.create('Release');
    await chats.post(themed.id, muse, 'newer than the general group');
    expect(chats.list().map((chat) => chat.id)).toEqual([GENERAL_CHAT_ID, themed.id]);
    await expect(chats.rename(GENERAL_CHAT_ID, 'x')).rejects.toThrow('always there');
    await expect(chats.archive(GENERAL_CHAT_ID, true)).rejects.toThrow('always there');
    await expect(chats.remove(GENERAL_CHAT_ID)).rejects.toThrow('always there');
  });

  it('keeps only the latest messages, so a group never fills up', async () => {
    let clock = 0;
    const { chats } = await integrationKit(() => (clock += 60_000));
    const { id } = await chats.create('Long');
    for (let sent = 0; sent <= INTEGRATION_LIMITS.messages; sent += 1) await chats.post(id, muse, `message ${sent}`);
    expect(chats.page(id, 0, 1)).toMatchObject({ eventCount: INTEGRATION_LIMITS.messages + 1, nextAfter: 2, hasMore: true, events: [{ position: 1 }] });
  }, 60_000);
});
