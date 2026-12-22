import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { HelperLog } from './HelperLog.js';

describe('HelperLog', () => {
  it('finds the warning signs with their time and short name, and nothing else', async () => {
    const root = await mkdtemp(join(tmpdir(), 'helper-'));
    const file = join(root, 'deck-tsnet.log');
    await writeFile(file, [
      '2026/12/22 18:10:00 tsnet stage proxy-checking lasted 7ms',
      '2026/12/22 18:12:40 accept tcp 127.0.0.1:7843: accept4: function not implemented',
      '2026/12/22 18:12:41 http: proxy error: dial tcp 127.0.0.1:7842: connect: connection refused',
      '2026/12/22 18:12:45 helper request: fetch failed',
      'garbage line without a time',
    ].join('\n') + '\n');
    const at = (h: number, m: number, s: number) => new Date(2026, 11, 22, h, m, s).toISOString();
    const log = new HelperLog(file);
    expect(await log.warnings(new Date(2026, 11, 22, 18, 11, 0))).toEqual([
      { at: at(18, 12, 40), kind: 'accept4-enosys' },
      { at: at(18, 12, 41), kind: 'proxy-refused' },
      { at: at(18, 12, 45), kind: 'fetch-failed' },
    ]);
    expect(await new HelperLog(join(root, 'missing.log')).warnings(new Date(0))).toEqual([]);
    await rm(root, { recursive: true, force: true });
  });
});
