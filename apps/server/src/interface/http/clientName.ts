import { CLIENT_NAME_HEADER } from '@deck/shared';
import type { FastifyRequest } from 'fastify';

/** The name a token client gave in its header, or null. */
export function clientName(request: FastifyRequest): string | null {
  const header = request.headers[CLIENT_NAME_HEADER];
  return typeof header === 'string' && header.trim() !== '' ? header.trim().slice(0, 40) : null;
}
