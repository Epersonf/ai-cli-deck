import { proxyTarget } from '@deck/shared';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { proxyCookie } from '../../../infrastructure/proxy/proxyCookie.js';
import {
  proxyRequestHeaders,
  proxyResponseHeaders,
} from '../../../infrastructure/proxy/proxyHeaders.js';
import { textEncoding } from '../../../infrastructure/proxy/textEncoding.js';
import { rewriteText } from '../../../infrastructure/proxy/rewriteText.js';
import { isLocalClient } from '../guards.js';
import { proxySocket } from './proxySocket.js';

/** Hosts the preview proxy answers on: `<site>.localhost`, one per proxied site. */
export const PROXY_HOST = /\.localhost(:\d+)?$/;
const TEXT =
  /^(text\/(html|css|javascript|xml)|application\/(javascript|json|xml|.*\+(json|xml)))/i;
const NO_BODY = new Set(['GET', 'HEAD']);

/** True when the site is the deck itself (a proxied deck page could drive the deck as the user). */
function isDeck(target: string, request: FastifyRequest): boolean {
  const url = new URL(target);
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  return loopback && Number(url.port || 80) === request.socket.localPort;
}

async function relay(request: FastifyRequest, reply: FastifyReply): Promise<FastifyReply> {
  const host = request.headers.host ?? '';
  const target = proxyTarget(host);
  if (target === null) return reply.code(404).send({ error: 'Not a proxy host' });
  if (!isLocalClient(request) || isDeck(target, request)) {
    return reply.code(403).send({ error: 'The preview proxy is for this device only' });
  }
  const body = NO_BODY.has(request.method) ? undefined : (request.body as Buffer | undefined);
  const upstream = await fetch(`${target}${request.url}`, {
    method: request.method,
    headers: proxyRequestHeaders(request.headers, host, target),
    redirect: 'manual',
    ...(body === undefined ? {} : { body: new Uint8Array(body) }),
  }).catch((error: unknown) => error as Error);
  if (upstream instanceof Error) return reply.code(502).send({ error: upstream.message });
  const type = upstream.headers.get('content-type') ?? '';
  const headers = proxyResponseHeaders(upstream.headers, target, host);
  const cookies = upstream.headers.getSetCookie().map(proxyCookie);
  if (cookies.length > 0) void reply.header('set-cookie', cookies);
  const raw = Buffer.from(await upstream.arrayBuffer());
  const encoding = TEXT.test(type) ? textEncoding(type) : null;
  const payload =
    encoding === null
      ? raw
      : Buffer.from(rewriteText(raw.toString(encoding), target, host), encoding);
  return reply.code(upstream.status).headers(headers).send(payload);
}

/** Pages of any site, shown in the preview frame: the proxy drops the headers that forbid framing. */
export async function previewProxyRoutes(app: FastifyInstance): Promise<void> {
  app.addContentTypeParser('*', { parseAs: 'buffer' }, (_request, body, done) => done(null, body));
  const constraints = { host: PROXY_HOST };
  // The deck's own pages (`/`, `/index.html`...) are exact routes, which win over `/*`: the proxy names them too.
  for (const url of ['/', '/*']) {
    app.route({ method: 'GET', url, constraints, handler: relay, wsHandler: proxySocket });
  }
  app.route({
    method: ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    url: '/*',
    constraints,
    handler: relay,
  });
}
