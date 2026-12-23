import type { FastifyRequest } from 'fastify';
import type { AgentPairing } from '../../../application/agents/AgentPairing.js';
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

  constructor(private readonly pairing: AgentPairing, private readonly secret: () => string) {}

  decide(request: FastifyRequest): AgentDecision {
    const node = readNode(request.headers, request.ip, this.secret());
    if (!node) return DENIED;
    const route = `${request.method} ${request.url.split('?')[0] ?? request.url}`;
    if (PAIRING_ASK.test(route)) {
      rememberNode(request, node);
      return { allow: true };
    }
    const grant = this.pairing.grantOf(node.id);
    if (!grant) return { allow: false, status: 403, error: 'This node is not paired' };
    const scope = scopeOfRoute(request.method, request.url);
    // The MCP endpoint is open to every paired agent; the tools it offers are the ones its scopes allow.
    const mcp = route === `POST ${AGENT_MCP_PATH}`;
    if (!mcp && (scope === null || !grant.scopes.includes(scope))) return { allow: false, status: 403, error: 'Scope not granted' };
    if (scope === 'files' && this.readsSecret(request)) return { allow: false, status: 403, error: 'Secret files are never readable by agents' };
    if (!this.limiter.consume(`agent:${node.id}`)) return { allow: false, status: 429, error: 'Rate limit exceeded' };
    rememberAgent(request, grant);
    return { allow: true };
  }

  private readsSecret(request: FastifyRequest): boolean {
    const query = request.query as Record<string, unknown> | undefined;
    const path = typeof query?.['path'] === 'string' ? query['path'] : '';
    return isSecretPath(path) || isSecretPath(request.url.split('?')[0] ?? '');
  }
}
