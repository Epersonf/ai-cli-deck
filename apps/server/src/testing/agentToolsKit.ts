import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { AgentToolsService, type AgentToolsDeps } from '../application/AgentToolsService.js';

export const OFF = { caveman: false, grillMe: false, browserHarness: false, graphify: false, toolDiet: false, skillDiet: false };

/** Stands for python and pip: records each step; a successful pip leaves the graphify program. */
export function fakePython(dir: string, fail?: string) {
  const calls: { args: string[]; timeoutMs: number }[] = [];
  const state = { fail };
  const run: AgentToolsDeps['run'] = (_command, args, _env, timeoutMs) => {
    calls.push({ args, timeoutMs });
    if (state.fail) return Promise.reject(new Error(state.fail));
    if (args.includes('pip')) {
      const bin = join(dir, 'agent-tools', 'graphify', 'bin');
      mkdirSync(bin, { recursive: true });
      writeFileSync(join(bin, 'graphify'), '');
      const browserBin = join(dir, 'agent-tools', 'browser-harness', 'bin');
      mkdirSync(browserBin, { recursive: true });
      writeFileSync(join(browserBin, 'browser-use'), '');
    }
    return Promise.resolve('');
  };
  return { calls, state, run };
}

export function service(dir: string, run: AgentToolsDeps['run']) {
  const skill = join(dir, 'SKILL.md');
  writeFileSync(skill, '---\nname: caveman\n---\nShort answers.');
  const grill = join(dir, 'GRILL.md');
  writeFileSync(grill, '<!-- credit -->\n---\nname: grilling\n---\nInterview the user.');
  const browserHarness = join(dir, 'BROWSER.md');
  writeFileSync(browserHarness, 'Control a browser through CDP.');
  return new AgentToolsService({
    stateDir: dir,
    graphifySource: '/src/graphify',
    cavemanSkill: skill,
    grillMeSkill: grill,
    browserHarnessSkill: browserHarness,
    run,
    platform: 'linux',
  });
}
