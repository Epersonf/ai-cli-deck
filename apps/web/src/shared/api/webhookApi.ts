import { WebhookStatusSchema, WebhookTestResultSchema, type WebhookUpdate } from '@deck/shared';
import { z } from 'zod';
import { request } from './client';

/** The webhook told when a chat finishes: settings (never the secret), a test, and the per-chat mark. */
export const webhookApi = {
  get: () => request(WebhookStatusSchema, 'GET', '/api/webhook'),
  save: (update: WebhookUpdate) => request(WebhookStatusSchema, 'PUT', '/api/webhook', update),
  test: () => request(WebhookTestResultSchema, 'POST', '/api/webhook/test'),
  mark: (sessionId: string, marked: boolean) =>
    request(
      z.object({}).passthrough(),
      'PUT',
      `/api/webhook/chats/${encodeURIComponent(sessionId)}`,
      {
        marked,
      },
    ),
};
