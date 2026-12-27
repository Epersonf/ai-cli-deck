import { SUBSCRIPTION_LIMITS } from '@deck/shared';
import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import type { SubscriptionActor } from '../../domain/subscription/SubscriptionActor.js';
import { subscriptionKit } from '../../testing/subscriptionKit.js';

const owner: SubscriptionActor = { id: 'owner', name: 'Owner', via: 'owner', full: true };
const duet: SubscriptionActor = { id: 'n1', name: 'Claude Duet', via: 'node', full: false };
const signal = { event: 'onReceiveMessage', chatId: 'c1', title: 'Group', sender: 'Muse', message: 'hi; rm -rf /' } as const;

describe('chat event subscriptions', () => {
  it('tells every listener of the event, the address with its headers and the script through its environment', async () => {
    const { subscriptions, post, runScript } = await subscriptionKit();
    await subscriptions.add(owner, { event: 'onReceiveMessage', url: 'https://a.example/x', headers: { Authorization: 'Bearer t' } });
    await subscriptions.add(owner, { event: 'onReceiveMessage', chatId: 'c1', script: 'notify' });
    await subscriptions.add(owner, { event: 'onDelete', script: 'other' });
    await subscriptions.dispatch(signal);
    expect(post).toHaveBeenCalledOnce();
    expect(post.mock.calls[0]?.[0].headers['Authorization']).toBe('Bearer t');
    expect(JSON.parse(post.mock.calls[0]?.[0].body ?? '{}')).toMatchObject({ event: 'onReceiveMessage', chatId: 'c1', text: expect.stringContaining('from Muse: hi') });
    expect(runScript).toHaveBeenCalledOnce();
    expect(runScript.mock.calls[0]?.[0]).toBe('notify');
    expect(runScript.mock.calls[0]?.[1]).toMatchObject({ DECK_EVENT_NAME: 'onReceiveMessage', DECK_CHAT_ID: 'c1' });
  });

  it('never gives header values or the query back, keeps them sealed on disk, and survives a restart', async () => {
    const { subscriptions, reopen, database } = await subscriptionKit();
    await subscriptions.add(owner, { event: 'onFinish', url: 'https://a.example/x?key=hidden', headers: { Authorization: 'Bearer secret-value' } });
    const [view] = (await reopen()).list(owner);
    expect(view).toMatchObject({ target: 'https://a.example/x', headerNames: ['Authorization'] });
    expect(JSON.stringify(view)).not.toMatch(/secret-value|hidden/);
    expect((await readFile(database)).toString('latin1')).not.toContain('secret-value');
  });

  it('keeps scripts to full access and lets a paired agent see and remove only its own', async () => {
    const { subscriptions } = await subscriptionKit('scoped');
    await expect(subscriptions.add(duet, { event: 'onFinish', script: 'x' })).rejects.toThrow('full access');
    await expect(subscriptions.add(duet, { event: 'onFinish' })).rejects.toThrow('either url or script');
    await expect(subscriptions.add(duet, { event: 'onFinish', chatId: 'nope', url: 'https://a.example' })).rejects.toThrow('not found');
    const theirs = await subscriptions.add(owner, { event: 'onFinish', url: 'https://a.example' });
    expect(subscriptions.list(duet)).toEqual([]);
    await expect(subscriptions.remove(duet, theirs.id)).rejects.toThrow('not found');
    await subscriptions.remove(owner, theirs.id);
    expect(subscriptions.list(owner)).toEqual([]);
  });

  it('stays quiet about a subscriber\'s own message, a revoked agent, and past the rate limit', async () => {
    const own = await subscriptionKit('scoped');
    await own.subscriptions.add(duet, { event: 'onReceiveMessage', url: 'https://a.example' });
    await own.subscriptions.dispatch({ ...signal, sender: 'Claude Duet' });
    expect(own.post).not.toHaveBeenCalled();
    for (let sent = 0; sent <= SUBSCRIPTION_LIMITS.perMinute; sent += 1) await own.subscriptions.dispatch(signal);
    expect(own.post).toHaveBeenCalledTimes(SUBSCRIPTION_LIMITS.perMinute);
    const revoked = await subscriptionKit('none');
    await revoked.subscriptions.add(duet, { event: 'onReceiveMessage', url: 'https://a.example' });
    await revoked.subscriptions.dispatch(signal);
    expect(revoked.post).not.toHaveBeenCalled();
  });
});
