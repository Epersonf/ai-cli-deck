import { proxyUrl } from '@deck/shared';

type Incoming = Record<string, string | string[] | undefined>;

const FORWARDED = ['content-type', 'accept', 'accept-language', 'cookie', 'user-agent', 'range'];
const REMOVED = new Set([
  'x-frame-options',
  'content-security-policy',
  'content-security-policy-report-only',
  'cross-origin-opener-policy',
  'cross-origin-embedder-policy',
  'cross-origin-resource-policy',
  'strict-transport-security',
  'content-length',
  'content-encoding',
  'transfer-encoding',
  'connection',
  'keep-alive',
  'set-cookie',
]);

/** What the proxy asks the site: the page's own request headers, as if the page were on the site itself. */
export function proxyRequestHeaders(
  incoming: Incoming,
  proxyHost: string,
  origin: string,
): Record<string, string> {
  const headers: Record<string, string> = {};
  for (const name of FORWARDED) {
    const value = incoming[name];
    if (typeof value === 'string') headers[name] = value;
  }
  if (typeof incoming['origin'] === 'string') headers['origin'] = origin;
  const referer = incoming['referer'];
  if (typeof referer === 'string') {
    headers['referer'] = referer.replace(`http://${proxyHost}`, origin);
  }
  return headers;
}

/** An absolute address of any site, made to go through the proxy (a relative one already does). */
function viaProxy(location: string, proxyHost: string): string {
  const port = proxyHost.split(':')[1] ?? '';
  return proxyUrl(location, { protocol: 'http:', hostname: 'localhost', port }) ?? location;
}

/** What the proxy answers: the site's headers minus the ones that forbid framing, with redirects kept in the proxy. */
export function proxyResponseHeaders(upstream: Headers, proxyHost: string): Record<string, string> {
  const headers: Record<string, string> = {};
  upstream.forEach((value, name) => {
    if (!REMOVED.has(name)) headers[name] = value;
  });
  const location = headers['location'];
  if (location !== undefined) headers['location'] = viaProxy(location, proxyHost);
  return headers;
}
