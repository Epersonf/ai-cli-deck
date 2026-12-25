import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { ServerErrorLog } from '../../application/ServerErrorLog.js';
import { markClientRequest } from './clientRequest.js';
import { registerErrorHandler } from './errors.js';

describe('server error handler', () => {
  it('keeps Request failed for clients and records the actual server error', async () => {
    const log = new ServerErrorLog(() => new Date('2026-12-25T00:00:00Z'));
    const app = Fastify();
    registerErrorHandler(app, log);
    app.addHook('onRequest', async (request) => markClientRequest(request));
    app.get('/api/failure', () => {
      throw new Error('database connection refused');
    });

    const response = await app.inject('/api/failure');
    expect(response.statusCode).toBe(500);
    expect(response.json()).toEqual({ error: 'Request failed' });
    expect(log.read()).toMatchObject([
      {
        method: 'GET',
        path: '/api/failure',
        status: 500,
        message: 'database connection refused',
      },
    ]);
    await app.close();
  });
});
