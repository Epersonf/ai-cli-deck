import Fastify from 'fastify';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { routineRoutes } from './routines.js';

const apps: FastifyInstance[] = [];
afterEach(async () => { await Promise.all(apps.splice(0).map((server) => server.close())); });

async function app(routines: Record<string, unknown>): Promise<FastifyInstance> {
  const server = Fastify();
  apps.push(server);
  registerErrorHandler(server);
  routineRoutes(server, { routines } as unknown as Container);
  await server.ready();
  return server;
}

describe('routine API', () => {
  it('lists routine views', async () => {
    const server = await app({ list: () => [{ id: 'r1', title: 'Test', nextRun: null }] });
    expect((await server.inject('/api/routines')).json()).toEqual({ routines: [{ id: 'r1', title: 'Test', nextRun: null }] });
  });

  it('deletes a routine', async () => {
    const remove = vi.fn(async () => undefined);
    const server = await app({ remove });
    expect((await server.inject({ method: 'DELETE', url: '/api/routines/r1' })).statusCode).toBe(204);
    expect(remove).toHaveBeenCalledWith('r1');
  });

  it('stores the owner zone', async () => {
    const rememberTimeZone = vi.fn(async () => undefined);
    const server = await app({ rememberTimeZone });
    expect((await server.inject({ method: 'PUT', url: '/api/routines/time-zone', payload: { timeZone: 'Europe/Lisbon' } })).statusCode).toBe(204);
    expect(rememberTimeZone).toHaveBeenCalledWith('Europe/Lisbon');
  });

  it('runs a routine now and returns its outcome', async () => {
    const runNow = vi.fn(async () => 'sent' as const);
    const server = await app({ runNow });
    const run = await server.inject({ method: 'POST', url: '/api/routines/r1/run' });
    expect(run.json()).toEqual({ id: 'r1', outcome: 'sent' });
    expect(runNow).toHaveBeenCalledWith('r1');
  });

  it('validates the owner time zone', async () => {
    const server = await app({ rememberTimeZone: async () => undefined });
    expect((await server.inject({ method: 'PUT', url: '/api/routines/time-zone', payload: { timeZone: '' } })).statusCode).toBe(400);
  });
});
