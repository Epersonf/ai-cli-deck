import {
  CHAT_META,
  WebhookSettingsSchema,
  type Session,
  type WebhookPayload,
  type WebhookSettings,
  type WebhookStatus,
  type WebhookTestResult,
  type WebhookUpdate,
} from '@deck/shared';
import type { EventBus } from '../../domain/events.js';
import { cutText } from '../cutText.js';
import { checkTarget } from './checkTarget.js';
import type { Resolve } from './vetTarget.js';

const MESSAGE_CHARS = 800;

export interface WebhookServiceDeps {
  store: { load(): Promise<WebhookSettings>; save(settings: WebhookSettings): Promise<void> };
  sender: { send(settings: WebhookSettings, payload: WebhookPayload): Promise<WebhookTestResult> };
  bus: EventBus;
  sessions: { get(id: string): Session | undefined };
  label(sessionId: string): string;
  now(): Date;
  log(message: string): void;
  resolve?: Resolve;
}

/**
 * Tells one address when a chat finishes answering. Delivery never blocks or breaks the chat: it
 * runs on its own, and a failure only leaves a line in the log (never the address or the secret).
 */
export class WebhookService {
  private settings: WebhookSettings = WebhookSettingsSchema.parse({});
  private readonly startedAt = new Map<string, number>();

  constructor(private readonly deps: WebhookServiceDeps) {}

  async restore(): Promise<void> {
    this.settings = await this.deps.store.load();
  }

  start(): void {
    this.deps.bus.subscribe((event) => {
      if (event.kind === 'busy' && event.busy) this.startedAt.set(event.sessionId, Date.now());
      else if (event.kind === 'turn-done') this.finished(event.sessionId, event.answer);
    });
  }

  status(): WebhookStatus {
    const { secret, ...rest } = this.settings;
    return { ...rest, hasSecret: secret !== '' };
  }

  async update(update: WebhookUpdate): Promise<WebhookStatus> {
    const next = WebhookSettingsSchema.parse({
      ...update,
      secret: update.secret ?? this.settings.secret,
    });
    if (next.url.trim() !== '') await checkTarget(next.url, next.allowLocal, this.deps.resolve);
    await this.deps.store.save(next);
    this.settings = next;
    return this.status();
  }

  /** Sends a sample event now and says how it went. */
  test(): Promise<WebhookTestResult> {
    const at = this.deps.now().toISOString();
    return this.deps.sender.send(this.settings, {
      event: 'chat.finished',
      chatId: 'test',
      title: 'Test from the deck',
      cwd: '',
      finishedAt: at,
      lastMessage: 'This is a test.',
      durationMs: 0,
    });
  }

  private finished(sessionId: string, answer: string): void {
    const { enabled, url, onlyMarked } = this.settings;
    const session = this.deps.sessions.get(sessionId);
    const started = this.startedAt.get(sessionId);
    this.startedAt.delete(sessionId);
    if (!enabled || url === '' || !session) return;
    if (onlyMarked && session.meta[CHAT_META.webhook] !== 'true') return;
    const payload: WebhookPayload = {
      event: 'chat.finished',
      chatId: sessionId,
      title: this.deps.label(sessionId),
      cwd: session.cwd,
      finishedAt: this.deps.now().toISOString(),
      lastMessage: cutText(answer, MESSAGE_CHARS),
      durationMs: started === undefined ? 0 : Math.max(0, Date.now() - started),
    };
    // Not awaited on purpose: the chat must never wait for, or fail because of, a webhook.
    void this.deps.sender
      .send(this.settings, payload)
      .then((result) => {
        if (!result.ok) this.deps.log(`Webhook not delivered: ${result.error ?? 'unknown error'}`);
      })
      .catch(() => this.deps.log('Webhook not delivered'));
  }
}
