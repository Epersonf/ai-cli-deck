import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { JsonAgentToolsStore } from './JsonAgentToolsStore.js';
import { JsonTokenSavingStore } from './JsonTokenSavingStore.js';

let dir: string;
beforeEach(async () => (dir = await mkdtemp(join(tmpdir(), 'deck-store-'))));
afterEach(() => rm(dir, { recursive: true, force: true }));

const times = Array.from({ length: 20 }, (_, i) => i);

describe('tool settings saved at the same moment', () => {
  it('all succeed and the last one wins (chat tools)', async () => {
    const store = new JsonAgentToolsStore(join(dir, 'agent-tools.json'));
    await Promise.all(times.map((i) => store.save({ caveman: i === 19, grillMe: i === 19, graphify: false, toolDiet: false, skillDiet: false })));
    expect(await store.load()).toEqual({ caveman: true, grillMe: true, graphify: false, toolDiet: false, skillDiet: false });
  });

  it('reads a file saved before grill-me existed as off', async () => {
    const path = join(dir, 'agent-tools.json');
    await writeFile(path, JSON.stringify({ caveman: true, graphify: false, toolDiet: false }));
    expect(await new JsonAgentToolsStore(path).load()).toMatchObject({ caveman: true, grillMe: false });
  });

  it('all succeed and the last one wins (token saving)', async () => {
    const store = new JsonTokenSavingStore(join(dir, 'token-saving.json'));
    await Promise.all(times.map((i) => store.save({ enabled: i === 19 })));
    expect(await store.load()).toEqual({ enabled: true });
  });
});
