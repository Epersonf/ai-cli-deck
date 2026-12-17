import { CHAT_META, WebhookUpdateSchema } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const Params = z.object({ id: z.string().min(1) });
const MarkBody = z.object({ marked: z.boolean() });

/** The webhook told when a chat finishes: read (never the secret), save, and send a test. */
export function webhookRoutes(app: FastifyInstance, container: Container): void {
  app.get('/api/webhook', () => container.webhook.status());
  app.put('/api/webhook', (request) =>
    container.webhook.update(parseWith(WebhookUpdateSchema, request.body)),
  );
  app.post('/api/webhook/test', () => container.webhook.test());
  /** Marks a chat so its end calls the webhook even when the webhook is limited to marked chats. */
  app.put('/api/webhook/chats/:id', async (request) => {
    const { id } = parseWith(Params, request.params);
    const { marked } = parseWith(MarkBody, request.body);
    await container.sessions.setMeta(id, CHAT_META.webhook, marked ? 'true' : '');
    return {};
  });
}
