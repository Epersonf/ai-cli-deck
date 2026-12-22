import { open } from 'node:fs/promises';
import type { HelperWarning } from './HelperWarning.js';
import { HELPER_PATTERNS } from './helperPatterns.js';

const TAIL_BYTES = 64 * 1024;
const LINE = /^(\d{4})\/(\d\d)\/(\d\d) (\d\d):(\d\d):(\d\d) (.*)$/;

/** Reads the helper log without changing it; only the time and the short name of a warning leave this class. */
export class HelperLog {
  constructor(private readonly path: string) {}

  async warnings(since: Date): Promise<HelperWarning[]> {
    const text = await this.tail();
    const found: HelperWarning[] = [];
    for (const line of text.split('\n')) {
      const parts = LINE.exec(line);
      if (!parts) continue;
      const [, y, mo, d, h, mi, s, message = ''] = parts;
      const at = new Date(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), Number(s)); // the helper logs local time
      const hit = HELPER_PATTERNS.find((pattern) => pattern.match.test(message));
      if (hit && at >= since) found.push({ at: at.toISOString(), kind: hit.kind });
    }
    return found;
  }

  private async tail(): Promise<string> {
    const file = await open(this.path, 'r').catch(() => null);
    if (!file) return '';
    try {
      const size = (await file.stat()).size;
      const length = Math.min(size, TAIL_BYTES);
      const buffer = Buffer.alloc(length);
      await file.read(buffer, 0, length, size - length);
      return buffer.toString('utf8');
    } catch { return ''; } finally { await file.close(); }
  }
}
