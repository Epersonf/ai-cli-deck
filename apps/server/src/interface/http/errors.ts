import type { FastifyInstance } from 'fastify';
import type { z } from 'zod';
import type { ServerErrorLog } from '../../application/ServerErrorLog.js';
import { DeckError, invalid } from '../../domain/errors.js';
import { isClientRequest } from './clientRequest.js';

export function parseWith<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw invalid(`Invalid request: ${detail}`);
  }
  return result.data;
}

export function registerErrorHandler(app: FastifyInstance, serverErrors?: ServerErrorLog): void {
  app.setErrorHandler((error, request, reply) => {
    const detail = error instanceof Error ? error : new Error(String(error));
    if (isClientRequest(request)) {
      const status = error instanceof DeckError ? error.httpStatus : ((error as { statusCode?: number }).statusCode ?? 500);
      if (status >= 500) {
        request.log.error({ err: error }, 'AI client API failure');
        serverErrors?.record(request.method, request.url, status, detail);
      }
      return reply.code(status).send({ error: 'Request failed' });
    }
    if (error instanceof DeckError) {
      if (error.httpStatus >= 500) serverErrors?.record(request.method, request.url, error.httpStatus, detail);
      return reply.code(error.httpStatus).send({ error: error.message });
    }
    // Fastify's own refusals (a body too large, bad JSON...) keep their 4xx status.
    const status = (error as { statusCode?: number }).statusCode;
    if (status !== undefined && status >= 400 && status < 500) {
      return reply.code(status).send({ error: (error as Error).message });
    }
    request.log.error({ err: error }, 'unhandled error');
    serverErrors?.record(request.method, request.url, 500, detail);
    return reply.code(500).send({ error: 'Internal server error' });
  });
}
