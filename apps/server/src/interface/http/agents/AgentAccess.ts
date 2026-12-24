import type { FastifyRequest } from 'fastify';
import type { AgentPairing } from '../../../application/agents/AgentPairing.js';
import type { TagPairing } from '../../../application/agents/TagPairing.js';
import type { AgentGrant } from '../../../domain/agents/AgentGrant.js';
import { covers } from '../../../domain/agents/covers.js';
import { AGENT_SCOPES } from '../../../domain/agents/agentScopes.js';
import type { TailnetIdentity } from '../../../domain/agents/TailnetIdentity.js';
import { ClientRateLimiter } from '../../../application/ClientRateLimiter.js';
import { isSecretPath } from '../../../domain/agents/isSecretPath.js';
import { scopeOfRoute } from '../../../domain/agents/scopeOfRoute.js';
import type { AgentDecision } from './AgentDecision.js';
import { AGENT_MCP_PATH } from './mcp/agentMcpPath.js';
import { rememberAgent, rememberNode } from './agentOf.js';
import { readNode } from './readNode.js';

const PAIRING_ASK = /^(?:POST \/api\/pairing\/requests|GET \/api\/pairing\/requests\/[A-Za-z0-9._-]+|POST \/api\/pairing\/requests\/[A-Za-z0-9._-]+\/confirm|POST \/api\/pair\/[A-Za-z0-9._-]+\/confirm)$/;
const DENIED = { allow: false, status: 401, error: 'Missing or invalid access token' } as const;

/**
 * The only door for a tailnet request without a token: it may ask to pair, and a node the owner approved may use
 * the routes its scopes cover. Every request is checked against the live grant, so a revocation applies at once.
 */
export class AgentAccess {
  private readonly limiter = new ClientRateLimiter();

  constructor(private readonly pairing: AgentPairing, private readonly secret: () => string, private readonly tags: TagPairing) {}

  decide(request: FastifyRequest): AgentDecision {
    const node = readNode(request.headers, request.ip, this.secret());
    if (!node) return DENIED;
    const pathname = request.url.split('?')[0] ?? request.url;
    const routePath = request.routeOptions.url;
    if (routePath === undefined || routePath === '*' || (!routePath.startsWith('/api/') && !routePath.startsWith('/ws/'))) return { allow: false, status: 403, error: 'Scope not granted' };
    const route = `${request.method} ${pathname}`;
    if (PAIRING_ASK.test(route)) {
      rememberNode(request, node);
      return { allow: true };
    }
    const grant = this.grantOf(node);
    if (!grant) return { allow: false, status: 403, error: 'This node is not paired' };
    const scope = scopeOfRoute(request.method, request.url);
    // The MCP endpoint is open to every paired agent; the tools it offers are the ones its scopes allow.
    const mcp = route === `POST ${AGENT_MCP_PATH}`;
    const full = grant.scopes.includes('full');
    if (!mcp && !full && (scope === null || !covers(grant.scopes, scope))) return { allow: false, status: 403, error: 'Scope not granted' };
    if (scope !== null && !grant.scopes.includes('full') && this.readsSecret(request)) return { allow: false, status: 403, error: 'Secret files are never readable by agents' };
    if (!this.limiter.consume(`agent:${node.id}`)) return { allow: false, status: 429, error: 'Rate limit exceeded' };
    rememberAgent(request, grant);
    return { allow: true };
  }

  /** What the node was paired for on its own plus what its Tailscale tags unlock, null when neither gives it anything. */
  private grantOf(node: TailnetIdentity): AgentGrant | null {
    const own = this.pairing.grantOf(node.id);
    const tagged = this.tags.grantFor(node);
    if (!own || !tagged) return own ?? tagged;
    return { ...own, scopes: AGENT_SCOPES.filter((scope) => own.scopes.includes(scope) || tagged.scopes.includes(scope)) };
  }

  private readsSecret(request: FastifyRequest): boolean {
    const query = request.query as Record<string, unknown> | undefined;
    const path = typeof query?.['path'] === 'string' ? query['path'] : '';
    return isSecretPath(path) || isSecretPath(request.url.split('?')[0] ?? '');
  }
}
