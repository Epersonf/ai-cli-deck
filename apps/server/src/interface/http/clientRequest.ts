import type { FastifyRequest } from 'fastify';

const requests = new WeakSet<FastifyRequest>();

export function markClientRequest(request: FastifyRequest): void {
  requests.add(request);
}

export function isClientRequest(request: FastifyRequest): boolean {
  return requests.has(request);
}
