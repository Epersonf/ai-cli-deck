import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Fastify from 'fastify';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { agentToolsRoutes } from '../interface/http/routes/agentTools.js';
import { registerErrorHandler } from '../interface/http/errors.js';
import type { Container } from '../interface/container.js';
import type { AgentToolsDeps } from './AgentToolsService.js';
import * as kit from '../testing/agentToolsKit.js';

let dir: string;
beforeEach(() => (dir = mkdtempSync(join(tmpdir(), 'deck-tools-'))));
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const ON = { ...kit.OFF, graphify: true };

const fakePython = (fail?: string) => kit.fakePython(dir, fail);
const service = (run: AgentToolsDeps['run']) => kit.service(dir, run);

/** The first HTTP app of a worker loads Fastify, slow when the whole suite runs at once. */
const SLOW_HTTP_MS = 20_000;

describe('installing Graphify', () => {
  it('gives the download and build minutes, not the seconds of a quick command', async () => {
    const python = fakePython();
    expect((await service(python.run).update(ON)).graphifyReady).toBe(true);
    const pip = python.calls.find((call) => call.args.includes('pip'));
    // A real install took more than two minutes on an arm64 Ubuntu.
    expect(pip?.timeoutMs).toBeGreaterThanOrEqual(10 * 60_000);
  });

  it('reports why it failed, stays off, and a retry starts from a clean environment', async () => {
    const python = fakePython('ensurepip is not available');
    const tools = service(python.run);
    await expect(tools.update(ON)).rejects.toMatchObject({
      kind: 'unavailable',
      message: 'Could not install Graphify: ensurepip is not available',
    });
    expect(tools.status()).toMatchObject({ graphify: false, graphifyReady: false });
    python.state.fail = undefined;
    expect((await tools.update(ON)).graphifyReady).toBe(true);
    expect(python.calls.at(-2)?.args).toContain('--clear');
  });

  it('runs once when asked twice at the same time', async () => {
    const python = fakePython();
    const tools = service(python.run);
    await Promise.all([tools.update(ON), tools.update(ON)]);
    expect(python.calls).toHaveLength(2); // one venv, one pip
  });

  it('does not hold the server start, and keeps the reason when the reinstall fails', async () => {
    writeFileSync(join(dir, 'agent-tools.json'), JSON.stringify(ON));
    let reject!: (error: Error) => void;
    const tools = service(() => new Promise((_resolve, fail) => (reject = fail)));
    await tools.restore(); // resolves although the install has not finished
    await expect.poll(() => typeof reject).toBe('function');
    reject(new Error('no network'));
    await expect.poll(() => tools.status().message).toContain('no network');
    // The broken install does not block the other switch.
    expect((await tools.update({ ...ON, caveman: true })).caveman).toBe(true);
  });

  it(
    'answers the settings screen with the reason, not "Internal server error"',
    async () => {
      const app = Fastify();
      registerErrorHandler(app);
      agentToolsRoutes(app, {
        agentTools: service(fakePython('No space left on device').run),
      } as unknown as Container);
      const reply = await app.inject({ method: 'PUT', url: '/api/agent-tools', payload: ON });
      expect(reply.statusCode).toBe(503);
      expect(reply.json()).toEqual({
        error: 'Could not install Graphify: No space left on device',
      });
      await app.close();
    },
    SLOW_HTTP_MS,
  );
});
