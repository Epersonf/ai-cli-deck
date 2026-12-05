import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Fastify from 'fastify';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { Container } from '../interface/container.js';
import { registerErrorHandler } from '../interface/http/errors.js';
import { sessionRoutes } from '../interface/http/routes/sessions.js';
import { JsonTokenSavingStore } from '../infrastructure/store/JsonTokenSavingStore.js';
import { RtkHooks, type RtkHooksDeps } from './RtkHooks.js';
import { TokenSavingService } from './TokenSavingService.js';

let dir: string;
beforeEach(() => (dir = mkdtempSync(join(tmpdir(), 'deck-rtk-'))));
afterEach(() => rmSync(dir, { recursive: true, force: true }));

function bundle() {
  const folder = join(dir, 'bundle', 'windows-x64');
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'rtk.exe'), '');
}

function service(run: RtkHooksDeps['run']) {
  const hooks = new RtkHooks({
    stateDir: join(dir, 'state'),
    bundleDir: join(dir, 'bundle'),
    providers: { get: () => undefined } as unknown as RtkHooksDeps['providers'],
    run,
    platform: 'win32',
    arch: 'x64',
  });
  return new TokenSavingService(new JsonTokenSavingStore(join(dir, 'token-saving.json')), hooks);
}

async function put(tokenSaving: TokenSavingService) {
  const app = Fastify();
  registerErrorHandler(app);
  sessionRoutes(app, { tokenSaving } as unknown as Container);
  const reply = await app.inject({
    method: 'PUT',
    url: '/api/token-saving',
    payload: { enabled: true },
  });
  await app.close();
  return { status: reply.statusCode, body: reply.json<{ error?: string }>() };
}

describe('RTK token saving', () => {
  it('never leaves a hook installer waiting for an answer nobody can give', async () => {
    bundle();
    const calls: string[][] = [];
    await service((_file, args) => (calls.push(args), Promise.resolve(''))).setEnabled(true);
    // Without --auto-patch the Claude installer asks, assumes "no" and still succeeds.
    expect(calls).toContainEqual(['init', '-g', '--hook-only', '--auto-patch']);
    for (const args of calls.filter((a) => !a.includes('--codex')))
      expect(args).toContain('--auto-patch');
  });

  it('says that this platform has no bundled binary, not "Internal server error"', async () => {
    const reply = await put(service(() => Promise.resolve('')));
    expect(reply.status).toBe(503);
    expect(reply.body.error).toContain('RTK bundle missing for windows-x64');
  }, 20_000);

  it('says why an installer failed and stays off', async () => {
    bundle();
    const tokenSaving = service(() => Promise.reject(new Error('settings.json is not valid JSON')));
    const reply = await put(tokenSaving);
    expect(reply.status).toBe(503);
    expect(reply.body.error).toContain('claude hooks: settings.json is not valid JSON');
    expect(tokenSaving.status().enabled).toBe(false);
  });
});
