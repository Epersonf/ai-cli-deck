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

describe('the skill diet', () => {
  const diet = { ...OFF, caveman: true, grillMe: true, skillDiet: true };

  it('lists the skills in one line each instead of their full text', async () => {
    const tools = service(fakePython().run);
    await tools.update(diet);
    const briefing = tools.briefing();
    expect(briefing).toContain('- caveman:');
    expect(briefing).toContain('call load_skill for it right now');
    expect(briefing).toContain('- grill-me:');
    expect(briefing).not.toContain('Short answers.');
    expect(briefing).not.toContain('Interview the user.');
  });

  it('load_skill returns the full instructions of an enabled skill', async () => {
    const tools = service(fakePython().run);
    await tools.update(diet);
    expect(tools.loadSkill('caveman').instructions).toContain('Short answers.');
    expect(tools.loadSkill('grill-me').instructions).toMatch(/ONLY when the user asks[\s\S]*Interview the user\./);
  });

  it('an unknown or disabled skill is a clear error listing the enabled ones', async () => {
    const tools = service(fakePython().run);
    await tools.update({ ...diet, grillMe: false });
    expect(() => tools.loadSkill('grill-me')).toThrow('Unknown skill "grill-me". Enabled skills: caveman.');
    expect(() => tools.loadSkill('nope')).toThrow(/Enabled skills: caveman/);
  });

  it('keeps the full text when the diet is off', async () => {
    const tools = service(fakePython().run);
    await tools.update({ ...diet, skillDiet: false });
    expect(tools.briefing()).toContain('Short answers.');
    expect(tools.briefing()).not.toContain('load_skill');
    expect(tools.skillDiet()).toBe(false);
  });
});
