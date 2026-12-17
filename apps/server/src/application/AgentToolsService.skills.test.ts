import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import * as kit from '../testing/agentToolsKit.js';

let dir: string;
beforeEach(() => (dir = mkdtempSync(join(tmpdir(), 'deck-skills-'))));
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const { OFF } = kit;
const ON = { ...OFF, graphify: true };
const fakePython = (fail?: string) => kit.fakePython(dir, fail);
const service = (run: Parameters<typeof kit.service>[1]) => kit.service(dir, run);

describe('the grill-me skill', () => {
  it('is injected only after an intro that says to use it when the user asks', async () => {
    const tools = service(fakePython().run);
    await tools.update({ ...OFF, grillMe: true });
    const briefing = tools.briefing();
    expect(briefing).toMatch(/^Grill-me skill: use it ONLY when the user asks/);
    expect(briefing).toContain('Interview the user.');
    expect(briefing).not.toContain('credit');
    expect(briefing).not.toContain('name: grilling');
  });

  it('adds nothing while it is off', async () => {
    const tools = service(fakePython().run);
    await tools.update(OFF);
    expect(tools.briefing()).not.toContain('Interview the user.');
  });
});

describe('offering Graphify', () => {
  it('tells a Claude agent to offer it, and to ask the user before enable_graphify, while it is off', async () => {
    const tools = service(fakePython().run);
    await tools.update(OFF);
    expect(tools.briefing(true)).toContain('enable_graphify');
    expect(tools.briefing(false)).not.toContain('enable_graphify');
  });

  it('does not offer it once on', async () => {
    const tools = service(fakePython().run);
    await tools.update(ON);
    expect(tools.briefing(true)).not.toContain('enable_graphify');
  });

  it('turns it on and installs it when the agent asks', async () => {
    const python = fakePython();
    const tools = service(python.run);
    await tools.update({ ...OFF, caveman: true });
    const reply = await tools.enableGraphify();
    expect(reply.note).toContain('next message');
    expect(tools.status()).toMatchObject({ graphify: true, graphifyReady: true, caveman: true });
    expect(python.calls.some((call) => call.args.includes('pip'))).toBe(true);
  });
});
