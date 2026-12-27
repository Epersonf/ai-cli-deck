import { DEFAULT_CLIENT_NAME, OWNER_NAME, type IntegrationSender } from '@deck/shared';
import type { FastifyRequest } from 'fastify';
import { agentOf } from '../http/agents/agentOf.js';
import { clientName } from '../http/clientName.js';
import { isClientRequest } from '../http/clientRequest.js';
import { hostnameOf, isLocalClient, isLoopbackHostname } from '../http/guards.js';

/**
 * Who wrote a message over HTTP. A paired agent is named by its approved grant, never by what it declares. A token
 * client on the tailnet holds the shared Deck token, so its declared name (author, or the client header) is all there
 * is and is marked as such.
 * Only the Deck's own app, on this machine, writes as the owner.
 */
export function integrationSender(request: FastifyRequest, declared: string): IntegrationSender {
  const grant = agentOf(request);
  if (grant) return { id: grant.node.id, name: grant.name, via: 'node' };
  const local = !isClientRequest(request) && isLocalClient(request) && isLoopbackHostname(hostnameOf(request.headers.host));
  if (local) return { id: 'owner', name: OWNER_NAME, via: 'owner' };
  const name = declared === DEFAULT_CLIENT_NAME ? (clientName(request) ?? declared) : declared;
  return { id: 'token', name, via: 'token' };
}
