import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import { ThermalExecutionGate } from '../../../application/ThermalExecutionGate.js';
import { registerErrorHandler } from '../errors.js';
import { registerSecurity } from '../security.js';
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

  it('defaults to round-robin and lets clients pick a scheduler preset', async () => {
    const server = Fastify();
    servers.push(server);
    registerErrorHandler(server);
    thermalRoutes(server, new ThermalExecutionGate(10, null, undefined, () => 8_000_000_000));
    expect((await server.inject('/api/resources/performance/schedulers')).json()).toMatchObject({ current: 'round-robin', default: 'round-robin', presets: { fifo: expect.any(String) } });
    const changed = await server.inject({ method: 'PUT', url: '/api/resources/performance', payload: { schedulingAlgorithm: 'fifo' } });
    expect(changed.json()).toMatchObject({ settings: { schedulingAlgorithm: 'fifo', maxConcurrentChats: 10 } });
    expect((await server.inject({ method: 'PUT', url: '/api/resources/performance', payload: { schedulingAlgorithm: 'random' } })).statusCode).toBe(400);
  });

  it('exposes queued chat IDs through the performance API', async () => {
    const server = Fastify();
    servers.push(server);
    registerErrorHandler(server);
    const gate = new ThermalExecutionGate(1, null, undefined, () => 4 * 1024 * 1024 * 1024);
    thermalRoutes(server, gate);
    const release = await gate.acquire(undefined, 'chat-active');
    const queued = gate.acquire(undefined, 'chat-next');
    const response = await server.inject('/api/resources/performance');
    expect(response.json()).toMatchObject({ queuedChats: 1, queue: [{ chatId: 'chat-next', position: 1 }] });
    release();
    (await queued)();
  });

  it('provides chat-specific bounded settings and persistent change history', async () => {
    const server = Fastify();
    servers.push(server);
    registerErrorHandler(server);
    const gate = new ThermalExecutionGate(4, null, undefined, () => 3_000_000_000);
    thermalRoutes(server, gate);
    const response = await server.inject({ method: 'PUT', url: '/api/chats/chat-one/resources', headers: { 'x-deck-token': 'not logged' }, payload: { temperatureLimitC: 38, memoryBudgetMiB: 400, maxConcurrentTurns: 1 } });
    expect(response.statusCode).toBe(200);
    expect(response.json().chatSettings).toMatchObject({ temperatureLimitC: 38, memoryBudgetMiB: 400, maxConcurrentTurns: 1 });
    expect((await server.inject({ method: 'PUT', url: '/api/chats/chat-one/resources', payload: { temperatureLimitC: 51 } })).statusCode).toBe(400);
    const audit = await server.inject('/api/resources/performance/audit');
    expect(audit.json().entries).toMatchObject([{ actor: 'deck-ui', scope: 'chat', target: 'chat-one' }]);
    expect(JSON.stringify(audit.json())).not.toContain('not logged');
  });

  it('attributes authenticated external-client changes while keeping the token out of history', async () => {
    const server = Fastify();
    servers.push(server);
    registerErrorHandler(server);
    registerSecurity(server, {
      bindHost: '127.0.0.1', allowedOrigins: [], allowedHosts: ['deck.example.ts.net'],
      isValidToken: (provided) => provided === 'token-value',
      isValidIntegrationToken: (provided) => provided === 'token-value',
    });
    thermalRoutes(server, new ThermalExecutionGate(2, null, undefined, () => 3_000_000_000));
    const headers = { host: 'deck.example.ts.net', 'x-deck-token': 'token-value' };
    expect((await server.inject({ url: '/api/resources/performance', headers })).statusCode).toBe(200);
    const changed = await server.inject({ method: 'PUT', url: '/api/resources/performance', headers, payload: { temperatureLimitC: 40, cpuPausePercent: 85 } });
    expect(changed.statusCode).toBe(200);
    const concurrency = await server.inject({ method: 'PUT', url: '/api/resources/performance', headers, payload: { maxConcurrentChats: 10 } });
    expect(concurrency.json().settings.maxConcurrentChats).toBe(10);
    const chatChanged = await server.inject({ method: 'PUT', url: '/api/chats/chat-logged/resources', headers, payload: { temperatureLimitC: 38 } });
    expect(chatChanged.statusCode).toBe(200);
    const audit = await server.inject({ url: '/api/resources/performance/audit', headers });
    expect(audit.json().entries).toMatchObject([
      { actor: 'external-ai-client', scope: 'global' },
      { actor: 'external-ai-client', scope: 'global' },
      { actor: 'external-ai-client', scope: 'chat', target: 'chat-logged' },
    ]);
    expect(JSON.stringify(audit.json())).not.toContain('token-value');
  });
});

describe('removing limits over the API', () => {
  it('answers 200, not 400, when temperature, memory and CPU limits are removed', async () => {
    const server = Fastify();
    servers.push(server);
    registerErrorHandler(server);
    const gate = new ThermalExecutionGate(1, null, undefined, () => 3_000_000_000);
    thermalRoutes(server, gate);
    const none = { temperatureLimitC: null, memoryReserveMiB: null, memoryPerChatMiB: null, cpuPausePercent: null, chatMemoryLimitMiB: null, chatCpuLimitPercent: null };
    const response = await server.inject({ method: 'PUT', url: '/api/resources/performance', payload: { maxConcurrentChats: 1, ...none } });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ thresholdC: null, maxConcurrentChats: 1, settings: none });
  });
});
