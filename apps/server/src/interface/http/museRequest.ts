import type { FastifyRequest } from 'fastify';

const requests = new WeakSet<FastifyRequest>();

export function markMuseRequest(request: FastifyRequest): void {
  requests.add(request);
}

export function isMuseRequest(request: FastifyRequest): boolean {
  return requests.has(request);
}
