import { z } from 'zod';
import type { FastifyInstance } from 'fastify';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const StartBody = z.object({ name: z.string().trim().min(1).max(60) });
const ConfirmBody = z.object({ code: z.string().regex(/^\d{4,12}$/) });
const Params = z.object({ id: z.string().min(1).max(80) });

/** Pairing for an AI client that has no token yet: the person reads the code on the Deck and tells it. */
export function clientPairingRoutes(app: FastifyInstance, c: Container): void {
  app.post('/api/pair', (request) => c.clientPairing.start(parseWith(StartBody, request.body).name));
  app.post('/api/pair/:id/confirm', (request) => ({
    token: c.clientPairing.confirm(
      parseWith(Params, request.params).id,
      parseWith(ConfirmBody, request.body).code,
    ),
  }));
}
