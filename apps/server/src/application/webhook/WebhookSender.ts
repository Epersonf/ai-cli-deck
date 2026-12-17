import type { WebhookPayload, WebhookSettings, WebhookTestResult } from '@deck/shared';
import { checkTarget, resolveHost, type Resolve } from './checkTarget.js';
import { signBody } from './signBody.js';

export type Fetcher = (url: string, init: RequestInit) => Promise<Response>;

export interface WebhookSenderDeps {
  fetch?: Fetcher;
  resolve?: Resolve;
  timeoutMs?: number;
  retryDelayMs?: number;
}

const TIMEOUT_MS = 5000;
const RETRY_DELAY_MS = 1000;

/**
 * One POST with a short timeout and one retry. Errors come back as plain text that never holds the secret or
 * the address (which may carry a token). Redirects are not followed: they could lead to an internal address.
 */
export class WebhookSender {
  private readonly fetcher: Fetcher;
  private readonly resolve: Resolve;
  private readonly timeoutMs: number;
  private readonly retryDelayMs: number;

  constructor(deps: WebhookSenderDeps = {}) {
    this.fetcher = deps.fetch ?? ((url, init) => fetch(url, init));
    this.resolve = deps.resolve ?? resolveHost;
    this.timeoutMs = deps.timeoutMs ?? TIMEOUT_MS;
    this.retryDelayMs = deps.retryDelayMs ?? RETRY_DELAY_MS;
  }

  async send(settings: WebhookSettings, payload: WebhookPayload): Promise<WebhookTestResult> {
    let target: URL;
    try {
      target = await checkTarget(settings.url, settings.allowLocal, this.resolve);
    } catch (error) {
      return { ok: false, error: error instanceof Error ? error.message : 'Blocked address' };
    }
    const first = await this.attempt(target, settings.secret, payload);
    if (first.ok) return first;
    await new Promise((resolve) => setTimeout(resolve, this.retryDelayMs));
    return this.attempt(target, settings.secret, payload);
  }

  private async attempt(
    target: URL,
    secret: string,
    payload: WebhookPayload,
  ): Promise<WebhookTestResult> {
    const body = JSON.stringify(payload);
    const headers: Record<string, string> = { 'content-type': 'application/json' };
    if (secret !== '') headers['x-deck-signature'] = signBody(secret, body);
    try {
      const response = await this.fetcher(target.href, {
        method: 'POST',
        headers,
        body,
        redirect: 'manual',
        signal: AbortSignal.timeout(this.timeoutMs),
      });
      return response.status >= 200 && response.status < 300
        ? { ok: true, error: null }
        : { ok: false, error: `The server answered ${response.status}` };
    } catch (error) {
      const timedOut = error instanceof Error && error.name === 'TimeoutError';
      return { ok: false, error: timedOut ? 'Timed out' : 'The request failed' };
    }
  }
}
