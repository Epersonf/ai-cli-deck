import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { ListingWatch } from '../../application/crash/ListingWatch.js';
import { slowListingHook } from './slowListingHook.js';

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('slowListingHook', () => {
  it('journals a slow tree listing without its path, and ignores a fast one', async () => {
    const lines: string[] = [];
    const app = Fastify();
    slowListingHook(app, new ListingWatch((line) => lines.push(line), 40));
    app.get('/api/sessions/:id/tree', async (request) => {
      if ((request.query as { path?: string }).path === 'slow') await pause(90);
      return { entries: [] };
    });
    app.get('/api/other', async () => ({}));
    await app.inject('/api/sessions/abc/tree?path=fast');
    await app.inject('/api/other');
    expect(lines).toEqual([]);
    await app.inject('/api/sessions/abc/tree?path=slow');
    expect(lines.length).toBeGreaterThan(0);
    expect(lines.at(-1)).toMatch(/listing-slow \/api\/sessions\/:id\/tree \d+ms status=200$/);
    expect(lines.join('\n')).not.toContain('slow?');
    expect(lines.join('\n')).not.toContain('abc');
    await app.close();
  });
});
