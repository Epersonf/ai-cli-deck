import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import { ThermalExecutionGate } from '../../../application/ThermalExecutionGate.js';
import { registerErrorHandler } from '../errors.js';
import { thermalRoutes } from './thermal.js';

const servers: ReturnType<typeof Fastify>[] = [];
afterEach(async () => Promise.all(servers.splice(0).map((server) => server.close())));

describe('thermal resource settings', () => {
  it('reports current temperature and persists a validated ceiling', async () => {
    const server = Fastify();
    servers.push(server);
    registerErrorHandler(server);
    const gate = new ThermalExecutionGate(2, null, undefined, () => 3_000_000_000);
    gate.observeTemperature(43);
    thermalRoutes(server, gate);
    const current = await server.inject('/api/resources/performance');
    expect(current.json()).toMatchObject({ temperatureC: 43, thresholdC: 42, paused: true });
    const changed = await server.inject({ method: 'PUT', url: '/api/resources/performance', payload: { thresholdC: 45 } });
    expect(changed.statusCode).toBe(200);
    expect(changed.json()).toMatchObject({ thresholdC: 45, paused: false });
    expect((await server.inject({ method: 'PUT', url: '/api/resources/performance', payload: { thresholdC: 55 } })).statusCode).toBe(400);
  });
});
