import { createHmac } from 'node:crypto';

/** The value of the `X-Deck-Signature` header: `sha256=` and the hex HMAC-SHA256 of the exact body sent. */
export function signBody(secret: string, body: string): string {
  return `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`;
}
