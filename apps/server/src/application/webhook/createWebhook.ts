import { join } from 'node:path';
import type { Session } from '@deck/shared';
import { JsonWebhookStore } from '../../infrastructure/store/JsonWebhookStore.js';
import type { EventBus } from '../../domain/events.js';
import { chatLabel } from '../chatLabel.js';
import { WebhookSender } from './WebhookSender.js';
import { WebhookService } from './WebhookService.js';

/** The webhook with its saved settings loaded, already listening for finished answers. */
export async function createWebhook(deps: {
  stateDir: string;
  bus: EventBus;
  sessions: { get(id: string): Session | undefined };
}): Promise<WebhookService> {
  const service = new WebhookService({
    store: new JsonWebhookStore(join(deps.stateDir, 'webhook.json')),
    sender: new WebhookSender(),
    bus: deps.bus,
    sessions: deps.sessions,
    label: chatLabel(deps.sessions),
    now: () => new Date(),
    log: (message) => console.error(message),
  });
  await service.restore();
  service.start();
  return service;
}
