import { randomUUID } from 'node:crypto';
import { invalid } from '../domain/errors.js';
import type { EventBus } from '../domain/events.js';

const REQUEST_TIMEOUT_MS = 3 * 60_000;

interface PendingSecret {
  sessionId: string;
  resolve(value: string | null): void;
  timer: NodeJS.Timeout;
}

/** Collects secrets privately, then passes each value directly to its requested consumer. */
export class SecretBroker {
  private readonly pending = new Map<string, PendingSecret>();

  constructor(
    private readonly bus: EventBus,
    private readonly newId: () => string = randomUUID,
  ) {}

  async request<T>(
    sessionId: string,
    prompt: string,
    destination: string,
    consume: (secret: string) => Promise<T> | T,
    details?: string,
  ): Promise<T> {
    const requestId = this.newId();
    const secret = await new Promise<string | null>((resolve) => {
      const timer = setTimeout(() => {
        this.pending.delete(requestId);
        resolve(null);
      }, REQUEST_TIMEOUT_MS);
      timer.unref();
      this.pending.set(requestId, { sessionId, resolve, timer });
      this.bus.publish({
        kind: 'secret-request',
        sessionId,
        requestId,
        prompt,
        destination,
        ...(details === undefined ? {} : { details }),
        expiresAt: Date.now() + REQUEST_TIMEOUT_MS,
      });
    });
    if (secret === null || secret === '') throw invalid('Secret entry was cancelled or expired.');
    return consume(secret);
  }

  answer(sessionId: string, requestId: string, secret: string | null): boolean {
    const pending = this.pending.get(requestId);
    if (!pending || pending.sessionId !== sessionId) return false;
    clearTimeout(pending.timer);
    this.pending.delete(requestId);
    pending.resolve(secret);
    return true;
  }
}
