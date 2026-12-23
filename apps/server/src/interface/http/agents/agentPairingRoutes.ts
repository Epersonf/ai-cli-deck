import { z } from 'zod';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { AGENT_SCOPES } from '../../../domain/agents/agentScopes.js';
import { AskRefused } from '../../../domain/agents/AskRefused.js';
import { forbidden } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';
import { nodeOf } from './agentOf.js';

const ScopesSchema = z.array(z.enum(AGENT_SCOPES)).max(AGENT_SCOPES.length);
const AskBody = z.object({ name: z.string().trim().min(1).max(60), scopes: ScopesSchema.default([]) }).strict();
const ApproveBody = z.object({ scopes: ScopesSchema }).strict();
const CodeBody = z.object({ code: z.string().regex(/^\d{6}$/) }).strict();
const IdParams = z.object({ id: z.string().min(1).max(80) });
const NodeParams = z.object({ nodeId: z.string().min(1).max(80) });
const VALID_FOR_SECONDS = 600;

/**
 * An external agent asks to pair (the node comes from Tailscale, never from the body) and the owner decides.
 * The owner routes sit behind the normal login and are not in any agent scope, so no agent can reach them.
 */
export function agentPairingRoutes(app: FastifyInstance, c: Container): void {
  const { agentPairing: pairing } = c;

  app.post('/api/pairing/requests', async (request, reply) => {
    const node = nodeOf(request);
    if (!node) throw forbidden('Only a tailnet node can ask to pair');
    const body = parseWith(AskBody, request.body);
    try {
      const ask = pairing.ask(node, body.name, body.scopes);
      return reply.code(201).send({ requestId: ask.id, expiresAt: ask.expiresAt, validForSeconds: VALID_FOR_SECONDS });
    } catch (error) {
      if (error instanceof AskRefused) return reply.code(error.status).send({ error: error.message });
      throw error;
    }
  });

  app.get('/api/pairing/requests/:id', (request) => {
    const node = nodeOf(request);
    if (!node) throw forbidden('Only a tailnet node can follow a pairing request');
    return pairing.statusFor(parseWith(IdParams, request.params).id, node);
  });

  const confirm = async (request: FastifyRequest, reply: FastifyReply) => {
    const node = nodeOf(request);
    if (!node) throw forbidden('Only a tailnet node can answer a pairing request');
    try {
      return await pairing.confirm(parseWith(IdParams, request.params).id, node, parseWith(CodeBody, request.body).code);
    } catch (error) {
      if (error instanceof AskRefused) return reply.code(error.status).send({ error: error.message });
      throw error;
    }
  };
  app.post('/api/pairing/requests/:id/confirm', confirm);
  app.post('/api/pair/:id/confirm', confirm);

  app.get('/api/pairing/agents', () => ({ scopes: AGENT_SCOPES, pending: pairing.pending(), agents: pairing.grants() }));
  app.post('/api/pairing/requests/:id/approve', async (request) => {
    await pairing.approve(parseWith(IdParams, request.params).id, parseWith(ApproveBody, request.body).scopes);
    return { paired: true };
  });
  /** The owner narrows what the agent asked for; the agent pairs when its code comes back. */
  app.put('/api/pairing/requests/:id/scopes', (request) =>
    pairing.choose(parseWith(IdParams, request.params).id, parseWith(ApproveBody, request.body).scopes));
  app.post('/api/pairing/requests/:id/refuse', async (request, reply) => {
    pairing.refuse(parseWith(IdParams, request.params).id);
    return reply.code(204).send();
  });
  app.delete('/api/pairing/agents/:nodeId', async (request, reply) => {
    await pairing.revoke(parseWith(NodeParams, request.params).nodeId);
    return reply.code(204).send();
  });
}
