import { createHmac } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { WebhookSettingsSchema, type WebhookPayload } from '@deck/shared';
import { WebhookSender, type Fetcher } from './WebhookSender';

const payload: WebhookPayload = {
  event: 'chat.finished',
  chatId: 'c1',
  title: 'Chat',
  cwd: '/work',
  finishedAt: '2026-01-01T00:00:00.000Z',
  lastMessage: 'done',
  durationMs: 1200,
};
const settings = (patch: object = {}) =>
  WebhookSettingsSchema.parse({ enabled: true, url: 'https://hooks.example/x', ...patch });
const publicHost = async () => ['93.184.216.34'];
const reply = (status: number) => new Response(null, { status });

function sender(fetcher: Fetcher, timeoutMs = 5000) {
  return new WebhookSender({ fetch: fetcher, resolve: publicHost, timeoutMs, retryDelayMs: 1 });
}

describe('WebhookSender', () => {
  it('posts the JSON signed with HMAC-SHA256 of the exact body', async () => {
    const fetcher = vi.fn<Fetcher>().mockResolvedValue(reply(200));
    const result = await sender(fetcher).send(settings({ secret: 's3cret' }), payload);
    expect(result).toEqual({ ok: true, error: null });
    const [url, init] = fetcher.mock.calls[0] ?? [];
    const body = String(init?.body);
    expect(url).toBe('https://hooks.example/x');
    expect(JSON.parse(body)).toEqual(payload);
    const headers = init?.headers as Record<string, string>;
    expect(headers['x-deck-signature']).toBe(
      `sha256=${createHmac('sha256', 's3cret').update(body).digest('hex')}`,
    );
    expect(init?.redirect).toBe('manual');
  });

  it('sends no signature without a secret', async () => {
    const fetcher = vi.fn<Fetcher>().mockResolvedValue(reply(204));
    await sender(fetcher).send(settings(), payload);
    expect(
      (fetcher.mock.calls[0]?.[1]?.headers as Record<string, string>)['x-deck-signature'],
    ).toBeUndefined();
  });

  it('tries once more after a failure', async () => {
    const fetcher = vi
      .fn<Fetcher>()
      .mockResolvedValueOnce(reply(500))
      .mockResolvedValueOnce(reply(200));
    expect((await sender(fetcher).send(settings(), payload)).ok).toBe(true);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it('gives up after the second failure, without the secret in the error', async () => {
    const fetcher = vi.fn<Fetcher>().mockRejectedValue(new Error('boom s3cret'));
    const result = await sender(fetcher).send(settings({ secret: 's3cret' }), payload);
    expect(result.ok).toBe(false);
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(JSON.stringify(result)).not.toContain('s3cret');
  });

  it('times out a server that never answers', async () => {
    const hang: Fetcher = (_url, init) =>
      new Promise((_resolve, reject) =>
        init.signal?.addEventListener('abort', () => reject(init.signal?.reason)),
      );
    const result = await sender(hang, 20).send(settings(), payload);
    expect(result).toEqual({ ok: false, error: 'Timed out' });
  });

  it('never calls a blocked address', async () => {
    const fetcher = vi.fn<Fetcher>();
    const result = await sender(fetcher).send(
      settings({ url: 'http://169.254.169.254/' }),
      payload,
    );
    expect(result.ok).toBe(false);
    expect(fetcher).not.toHaveBeenCalled();
  });
});
