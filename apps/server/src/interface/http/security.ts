import { createHash } from 'node:crypto';
import {
  AGENT_PATH,
  MCP_PATH,
  PEER_PATH,
  TOKEN_HEADER,
  TOKEN_QUERY,
  proxyTarget,
} from '@deck/shared';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import { isLoopbackHost } from '../../infrastructure/config/bind.js';
import { ClientRateLimiter } from '../../application/ClientRateLimiter.js';
import { isClientRequest, markClientRequest } from './clientRequest.js';
import type { SecurityOptions } from '../container.js';
import {
  isAllowedHost,
  isAllowedOrigin,
  isLocalClient,
  isLoopbackAddress,
  isLoopbackHostname,
  hostnameOf,
} from './guards.js';

const PROTECTED_PREFIXES = ['/api', '/ws'];
/** Agent-facing endpoints: reachable from this machine only, never from the network. */
const LOCAL_ONLY_PREFIXES = [MCP_PATH, AGENT_PATH];
/** Reachable without a token (still origin/host checked): the login handshake itself. */
const PUBLIC_PATHS = new Set(['/api/login', '/api/auth']);

/**
 * The path a request means on this deck: a paired deck's app under `/peer/<id>/` is judged by what follows,
 * so its API and sockets need this deck's token and its static files do not (like this deck's own).
 */
function ownPath(url: string): string {
  if (!url.startsWith(`${PEER_PATH}/`)) return url;
  const rest = url.slice(PEER_PATH.length + 1);
  const slash = rest.indexOf('/');
  return slash < 0 ? '/' : rest.slice(slash);
}

function readToken(request: FastifyRequest): string | undefined {
  const header = request.headers[TOKEN_HEADER];
  if (typeof header === 'string') return header;
  const query = request.query as Record<string, unknown> | undefined;
  const fromQuery = query?.[TOKEN_QUERY];
  return typeof fromQuery === 'string' ? fromQuery : undefined;
}

function aiClientScope(method: string, url: string): boolean {
  const path = url.split('?')[0] ?? url;
  return (
    (method === 'GET' && ['/api/chats', '/api/chats/titles', '/api/sessions', '/api/providers', '/api/files'].includes(path)) ||
    (method === 'GET' && /^\/api\/phone\/(?:audit|battery|device|memory|storage|sensors|network)$/.test(path)) ||
    (method === 'POST' && (path === '/api/phone/torch' || path === '/api/phone/install-apk')) ||
    (method === 'POST' && path === '/api/phone/update-request') ||
    (method === 'POST' && path === '/api/chats') ||
    (method === 'GET' && /^\/api\/providers\/[A-Za-z0-9._-]+\/models$/.test(path)) ||
    (/^(?:GET|PATCH) \/api\/chats\/[A-Za-z0-9._-]+\/config$/.test(`${method} ${path}`)) ||
    (/^GET \/api\/(?:chats|sessions)\/[A-Za-z0-9._-]+(?:\/(?:events|tree|file|git|git\/review|git\/diff|chat))?$/.test(`${method} ${path}`)) ||
    (/^POST \/api\/chats\/[A-Za-z0-9._-]+\/(?:messages|stop)$/.test(`${method} ${path}`)) ||
    (/^POST \/api\/sessions\/[A-Za-z0-9._-]+\/interrupt$/.test(`${method} ${path}`)) ||
    (/^POST \/api\/chats\/[A-Za-z0-9._-]+\/permissions\/[A-Za-z0-9._-]+\/decision$/.test(`${method} ${path}`)) ||
    (/^DELETE \/api\/chats\/[A-Za-z0-9._-]+$/.test(`${method} ${path}`)) ||
    (/^PATCH \/api\/chats\/[A-Za-z0-9._-]+\/archive$/.test(`${method} ${path}`)) ||
    (method === 'GET' && path === '/api/approvals') ||
    (/^POST \/api\/approvals\/[A-Za-z0-9._-]+\/decision$/.test(`${method} ${path}`)) ||
    (method === 'POST' && path === '/api/external/exec') ||
    (method === 'POST' && path === '/api/external/browser') ||
    (method === 'POST' && path === '/api/external/secret') ||
    (method === 'GET' && path === '/api/external/exec/audit') ||
    (method === 'GET' && path === '/api/external/crashes') ||
    (method === 'GET' && path === '/api/external/version') ||
    ((method === 'GET' || method === 'PUT') && path === '/api/resources/performance') ||
    (method === 'GET' && path === '/api/resources/performance/audit') ||
    /^GET \/api\/chats\/[A-Za-z0-9._-]+\/resources$/.test(`${method} ${path}`) ||
    /^PUT \/api\/chats\/[A-Za-z0-9._-]+\/resources$/.test(`${method} ${path}`)
  );
}

function chatId(url: string): string | null {
  const id = url.match(/^\/api\/(?:chats|sessions)\/([A-Za-z0-9._-]+)/)?.[1];
  if (id) return id;
  if (url.startsWith('/api/files?')) return new URL(url, 'http://deck.local').searchParams.get('sessionId');
  return null;
}

function allowedHosts(options: SecurityOptions): readonly string[] {
  const configured = options.allowedHosts ?? [];
  return typeof configured === 'function' ? configured() : configured;
}

export function registerSecurity(app: FastifyInstance, options: SecurityOptions): void {
  const clientLimiter = new ClientRateLimiter();
  const loopbackBind = isLoopbackHost(options.bindHost);
  app.addHook('onRequest', async (request, reply) => {
    const url = request.url;
    const hostname = hostnameOf(request.headers.host).toLowerCase();
    const hosts = allowedHosts(options);
    const tailnetHost = loopbackBind && hosts.includes(hostname);
    const deckToken = request.headers[TOKEN_HEADER];
    const usingDeckToken = tailnetHost && options.isValidIntegrationToken?.(typeof deckToken === 'string' ? deckToken : undefined) === true;
    if (tailnetHost && !usingDeckToken) return reply.code(401).send({ error: 'Missing or invalid access token' });
    if (url.split('?')[0] === '/api/external/health' && request.method === 'GET') {
      if (!tailnetHost || !isAllowedHost(request.headers.host, loopbackBind, hosts)) return reply.code(403).send({ error: 'Origin or host not allowed' });
      if (request.headers.origin !== undefined && !isAllowedOrigin(request.headers.origin, request.headers.host, options.allowedOrigins)) return reply.code(403).send({ error: 'Origin or host not allowed' });
      if (options.isValidIntegrationToken?.(typeof deckToken === 'string' ? deckToken : undefined) !== true) return reply.code(401).send({ error: 'Missing or invalid access token' });
      markClientRequest(request);
      return;
    }
    if (usingDeckToken) {
      const { host, origin } = request.headers;
      if (
        !isAllowedHost(host, loopbackBind, hosts) ||
        !(origin === undefined || isAllowedOrigin(origin, host, options.allowedOrigins))
      ) return reply.code(403).send({ error: 'Origin or host not allowed' });
      if (!aiClientScope(request.method, url)) return reply.code(403).send({ error: 'Request not allowed' });
      const key = createHash('sha256').update(String(deckToken)).digest('hex');
      if (!clientLimiter.consume(key)) return reply.code(429).send({ error: 'Rate limit exceeded' });
      markClientRequest(request);
      return;
    }
    // A proxied site's own paths (its /api, say) are the site's; the proxy route lets only this machine in.
    if (proxyTarget(request.headers.host) !== null) return;
    if (LOCAL_ONLY_PREFIXES.some((prefix) => url.startsWith(prefix))) {
      const hostOk = isLoopbackHostname(hostnameOf(request.headers.host));
      if (isLoopbackAddress(request.ip) && hostOk) return;
      return reply.code(403).send({ error: 'Agent endpoints are reachable from localhost only' });
    }
    const path = ownPath(url);
    if (!PROTECTED_PREFIXES.some((prefix) => path.startsWith(prefix))) return;
    const { host, origin } = request.headers;
    if (
      !isAllowedHost(host, loopbackBind, hosts) ||
      !isAllowedOrigin(origin, host, options.allowedOrigins)
    ) {
      return reply.code(403).send({ error: 'Origin or host not allowed' });
    }
    if (PUBLIC_PATHS.has(path.split('?')[0] ?? path)) return;
    if (!options.isValidToken(readToken(request), isLocalClient(request))) {
      return reply.code(401).send({ error: 'Missing or invalid access token' });
    }
  });
  app.addHook('onResponse', async (request, reply) => {
    if (!isClientRequest(request)) return;
    request.log.info({
      integration: 'ai-client', method: request.method, route: request.url.split('?')[0], chatId: chatId(request.url),
      statusCode: reply.statusCode,
    }, 'AI client API call');
  });
}


