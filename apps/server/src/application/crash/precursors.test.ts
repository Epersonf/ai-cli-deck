import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { CrashJournal } from './CrashJournal.js';
import { ListingWatch } from './ListingWatch.js';

const dirs: string[] = [];
afterEach(async () => { await Promise.all(dirs.splice(0).map((d) => rm(d, { recursive: true, force: true }))); });
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('slow or abandoned Files listings before a crash', () => {
  it('reach the next crash entry with their time, duration and result, and nothing about the files', async () => {
    const root = await mkdtemp(join(tmpdir(), 'precursor-')); dirs.push(root);
    const sample = () => ({ memory: null, temperatureC: null, workingChats: [], recentEvents: [] });
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(15);
    const watch = new ListingWatch((line) => first.note(line), 30);
    watch.start('/api/sessions/:id/tree').done('status=200'); // fast: not recorded
    const slow = watch.start('/api/sessions/:id/tree');
    await pause(70);
    slow.done('status=200');
    const abandoned = watch.start('/api/files');
    await pause(50);
    abandoned.done('aborted'); // the heartbeat that follows is the last thing written before the kill
    await pause(60);
    first.stop();
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await second.begin(60_000);
    second.stop();
    const events = (await second.list())[0]?.recentEvents ?? [];
    const slowLines = events.filter((line) => line.includes('listing-slow'));
    expect(slowLines.some((line) => /^\d{4}-\d\d-\d\dT[\d:.]+Z listing-slow \/api\/sessions\/:id\/tree \d+ms status=200$/.test(line))).toBe(true);
    expect(slowLines.some((line) => /listing-slow \/api\/files \d+ms aborted$/.test(line))).toBe(true);
    expect(slowLines.filter((line) => line.includes('status=200'))).toHaveLength(1);
  });
});
