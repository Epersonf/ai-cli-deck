import type { FastifyRequest } from 'fastify';
import type { AgentGrant } from '../../../domain/agents/AgentGrant.js';
import type { TailnetNode } from '../../../domain/agents/TailnetNode.js';

const grants = new WeakMap<FastifyRequest, AgentGrant>();
const nodes = new WeakMap<FastifyRequest, TailnetNode>();

/** Remembers which approved agent a request belongs to (set by the access check, read by the handlers). */
export const rememberAgent = (request: FastifyRequest, grant: AgentGrant): void => void grants.set(request, grant);
export const agentOf = (request: FastifyRequest): AgentGrant | undefined => grants.get(request);
/** The tailnet node of a request that asked to pair (it has no grant yet). */
export const rememberNode = (request: FastifyRequest, node: TailnetNode): void => void nodes.set(request, node);
export const nodeOf = (request: FastifyRequest): TailnetNode | undefined => nodes.get(request);
