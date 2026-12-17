import { describe, expect, it, vi } from 'vitest';
import { WebhookSettingsSchema, type WebhookSettings } from '@deck/shared';
import { EventBus } from '../../domain/events';
import { sessionOf } from '../orchestration/fakeSessions';
import { WebhookService } from './WebhookService';

const flush = () => new Promise((r) => setTimeout(r, 0));

function setup(initial: Partial<WebhookSettings> = {}, meta: Record<string, string> = {}) {
  const bus = new EventBus();
  const saved: WebhookSettings[] = [];
  const send = vi.fn().mockResolvedValue({ ok: true, error: null });
  const log = vi.fn();
  const service = new WebhookService({
    store: {
      load: async () =>
        WebhookSettingsSchema.parse({ enabled: true, url: 'https://hooks.example/x', ...initial }),
      save: async (s) => void saved.push(s),
    },
    sender: { send },
    bus,
    sessions: { get: (id) => (id === 's1' ? sessionOf('s1', { meta }) : undefined) },
    label: () => 'My chat',
    now: () => new Date('2026-01-01T00:00:10.000Z'),
    log,
    resolve: async () => ['93.184.216.34'],
  });
  service.start();
  const finish = () => {
    bus.publish({ kind: 'busy', sessionId: 's1', busy: true });
    bus.publish({ kind: 'turn-done', sessionId: 's1', error: null, answer: 'All done' });
  };
  return { service, send, log, saved, finish };
}

describe('WebhookService', () => {
  it('posts chat.finished with the chat details when an answer ends', async () => {
    const { service, send, finish } = setup();
    await service.restore();
    finish();
    await flush();
    expect(send).toHaveBeenCalledOnce();
    expect(send.mock.calls[0]?.[1]).toMatchObject({
      event: 'chat.finished',
      chatId: 's1',
      title: 'My chat',
      cwd: '/work/s1',
      lastMessage: 'All done',
      finishedAt: '2026-01-01T00:00:10.000Z',
    });
  });

  it('does nothing while it is off', async () => {
    const { service, send, finish } = setup({ enabled: false });
    await service.restore();
    finish();
    await flush();
    expect(send).not.toHaveBeenCalled();
  });

  it('with "only marked chats", skips an unmarked chat and sends a marked one', async () => {
    const unmarked = setup({ onlyMarked: true });
    await unmarked.service.restore();
    unmarked.finish();
    const marked = setup({ onlyMarked: true }, { webhook: 'true' });
    await marked.service.restore();
    marked.finish();
    await flush();
    expect(unmarked.send).not.toHaveBeenCalled();
    expect(marked.send).toHaveBeenCalledOnce();
  });

  it('a failing webhook only leaves a log line and never throws into the chat', async () => {
    const { service, send, log, finish } = setup({ secret: 's3cret' });
    send.mockRejectedValue(new Error('network down s3cret'));
    await service.restore();
    expect(finish).not.toThrow();
    await flush();
    expect(log).toHaveBeenCalledWith('Webhook not delivered');
    expect(JSON.stringify(log.mock.calls)).not.toContain('s3cret');
  });

  it('does not wait for a slow webhook', async () => {
    const { service, send, finish } = setup();
    send.mockReturnValue(new Promise(() => undefined));
    await service.restore();
    expect(finish).not.toThrow();
  });

  it('never gives the secret back, and keeps it when an update leaves it out', async () => {
    const { service, saved } = setup({ secret: 'keep-me' });
    await service.restore();
    expect(service.status()).toMatchObject({ hasSecret: true });
    expect(JSON.stringify(service.status())).not.toContain('keep-me');
    await service.update({
      enabled: true,
      url: 'https://hooks.example/y',
      onlyMarked: false,
      allowLocal: false,
    });
    expect(saved[0]?.secret).toBe('keep-me');
  });

  it('refuses to save an internal address unless local destinations are allowed', async () => {
    const { service } = setup();
    await service.restore();
    const body = {
      enabled: true,
      url: 'http://127.0.0.1:9000/hook',
      onlyMarked: false,
      allowLocal: false,
    };
    await expect(service.update(body)).rejects.toThrow('internal');
    await expect(service.update({ ...body, allowLocal: true })).resolves.toMatchObject({
      allowLocal: true,
    });
  });

  it('sends a test event on demand', async () => {
    const { service, send } = setup();
    await service.restore();
    await service.test();
    expect(send.mock.calls[0]?.[1]).toMatchObject({ event: 'chat.finished', chatId: 'test' });
  });
});
