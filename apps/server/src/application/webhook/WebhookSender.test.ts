import { createHmac } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { WebhookSettingsSchema, type WebhookPayload } from '@deck/shared';
import { WebhookSender } from './WebhookSender';
import type { Post } from './postPinned';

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

function sender(post: Post, timeoutMs = 5000, resolve = publicHost) {
  return new WebhookSender({ post, resolve, timeoutMs, retryDelayMs: 1 });
}

describe('WebhookSender', () => {
  it('posts the JSON signed with HMAC-SHA256 of the exact body', async () => {
    const fetcher = vi.fn<Post>().mockResolvedValue(200);
    const result = await sender(fetcher).send(settings({ secret: 's3cret' }), payload);
    expect(result).toEqual({ ok: true, error: null });
    const request = fetcher.mock.calls[0]?.[0];
    const body = String(request?.body);
    expect(request?.url.href).toBe('https://hooks.example/x');
    expect(JSON.parse(body)).toEqual(payload);
    expect(request?.headers['x-deck-signature']).toBe(
      `sha256=${createHmac('sha256', 's3cret').update(body).digest('hex')}`,
    );
  });

  it('sends no signature without a secret', async () => {
    const fetcher = vi.fn<Post>().mockResolvedValue(204);
    await sender(fetcher).send(settings(), payload);
    expect(fetcher.mock.calls[0]?.[0].headers['x-deck-signature']).toBeUndefined();
  });

  it('tries once more after a failure', async () => {
    const fetcher = vi
      .fn<Post>()
      .mockResolvedValueOnce(500)
      .mockResolvedValueOnce(200);
    expect((await sender(fetcher).send(settings(), payload)).ok).toBe(true);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it('gives up after the second failure, without the secret in the error', async () => {
    const fetcher = vi.fn<Post>().mockRejectedValue(new Error('boom s3cret'));
    const result = await sender(fetcher).send(settings({ secret: 's3cret' }), payload);
    expect(result.ok).toBe(false);
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(JSON.stringify(result)).not.toContain('s3cret');
  });

  it('times out a server that never answers', async () => {
    const timeout = Object.assign(new Error('late'), { name: 'TimeoutError' });
    const result = await sender(vi.fn<Post>().mockRejectedValue(timeout), 20).send(
      settings(),
      payload,
    );
    expect(result).toEqual({ ok: false, error: 'Timed out' });
  });

  it('never calls a blocked address', async () => {
    const fetcher = vi.fn<Post>();
    const result = await sender(fetcher).send(
      settings({ url: 'http://169.254.169.254/' }),
      payload,
    );
    expect(result.ok).toBe(false);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('connects to the IP it checked and never asks DNS again (rebinding)', async () => {
    const answers = [['93.184.216.34'], ['10.0.0.5']];
    const resolve = vi.fn(async () => answers.shift() ?? ['10.0.0.5']);
    const post = vi.fn<Post>().mockResolvedValueOnce(500).mockResolvedValueOnce(200);
    const result = await sender(post, 5000, resolve).send(settings(), payload);
    expect(result.ok).toBe(true);
    expect(resolve).toHaveBeenCalledTimes(1);
    expect(post.mock.calls.map(([request]) => request.addresses)).toEqual([
      ['93.184.216.34'],
      ['93.184.216.34'],
    ]);
  });
});
