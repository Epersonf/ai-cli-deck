import type { ShownCode } from '../domain/network.js';
import { forbidden, notFound, unavailable } from '../domain/errors.js';
import type { PairingRequests } from './PairingRequests.js';

/**
 * An external AI client asking for access: the deck shows a code, the person tells it to the client, and
 * the right code hands over the access token. Reuses the deck's pairing requests, so the open limit,
 * expiry and growing wait after wrong codes apply here too.
 */
export class ClientPairing {
  private readonly shown = new Map<string, ShownCode>();

  constructor(
    private readonly requests: PairingRequests,
    private readonly token: () => string | null,
  ) {}

  start(name: string): { id: string } {
    if (this.token() === null) throw unavailable('This deck has no access token to hand over');
    const before = new Set(this.requests.list().map((request) => request.id));
    const shown = this.requests.show({ name });
    const created = this.requests.list().find((request) => !before.has(request.id));
    if (!created) throw unavailable('Pairing is paused for a moment, try again later');
    this.shown.set(created.id, shown);
    shown.onCancel(() => this.shown.delete(created.id));
    return { id: created.id };
  }

  confirm(id: string, code: string): string {
    const shown = this.shown.get(id);
    const token = this.token();
    if (!shown || token === null) throw notFound('Pairing request');
    this.shown.delete(id);
    if (shown.code !== code) {
      shown.done('wrong');
      throw forbidden('Wrong code');
    }
    shown.done('paired');
    return token;
  }
}
