import { proxyHost } from './proxyHost.js';

/** Where the preview frame is opened from: the address the deck itself was opened at. */
export interface DeckLocation {
  protocol: string;
  hostname: string;
  port: string;
}

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * The address that shows `page` through the deck's preview proxy, or null when it cannot: the page is not
 * http(s), or the deck is not open on this same device over http (`*.localhost` only means this device there).
 */
export function proxyUrl(page: string, deck: DeckLocation): string | null {
  if (deck.protocol !== 'http:' || !LOOPBACK.has(deck.hostname)) return null;
  let url: URL;
  try {
    url = new URL(page);
  } catch {
    return null;
  }
  const host = proxyHost(url.origin);
  if (host === null) return null;
  const port = deck.port === '' ? '' : `:${deck.port}`;
  return `http://${host}${port}${url.pathname}${url.search}${url.hash}`;
}
