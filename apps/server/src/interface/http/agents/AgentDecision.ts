import type { FastifyRequest } from 'fastify';

/** What the access check decided for a request from the tailnet that carries no token. */
export type AgentDecision = { allow: true } | { allow: false; status: 401 | 403 | 429; error: string };


/** Decides tailnet requests that carry no token: pairing asks and approved agents. */
export interface AgentGate {
  decide(request: FastifyRequest): AgentDecision;
}
