import { z } from 'zod';
import type { FastifyInstance } from 'fastify';
import { AGENT_SCOPES } from '../../../domain/agents/agentScopes.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const ApproveBody = z.object({ tag: z.string().trim().min(1).max(80), scopes: z.array(z.enum(AGENT_SCOPES)).max(AGENT_SCOPES.length) }).strict();
const TagParams = z.object({ tag: z.string().min(1).max(80) });

/**
 * The owner approves a Tailscale tag once and every node that carries it is paired with those scopes. These routes
 * sit behind the normal login and are in no agent scope, so a tagged agent cannot widen its own access.
 */
export function agentTagRoutes(app: FastifyInstance, c: Container): void {
  const { tagPairing: tags } = c;
  app.get('/api/pairing/tags', () => ({ scopes: AGENT_SCOPES, tags: tags.tags() }));
  app.post('/api/pairing/tags', async (request) => {
    const body = parseWith(ApproveBody, request.body);
    return tags.approve(body.tag, body.scopes);
  });
  app.delete('/api/pairing/tags/:tag', async (request, reply) => {
    await tags.revoke(parseWith(TagParams, request.params).tag);
    return reply.code(204).send();
  });
}
