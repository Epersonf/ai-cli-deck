import { describe, expect, it } from 'vitest';
import { ServerErrorLog } from './ServerErrorLog.js';

describe('server error log', () => {
  it('keeps bounded details newest last and returns only the requested tail', () => {
    let tick = 0;
    const log = new ServerErrorLog(() => new Date(tick++ * 1000));
    for (let index = 0; index < 55; index += 1) {
      log.record('GET', `/api/items/${index}?secret=hidden`, 500, new Error(`failure ${index}`));
    }

    expect(log.read(2)).toEqual([
      {
        at: '1970-01-01T00:00:53.000Z',
        method: 'GET',
        path: '/api/items/53',
        status: 500,
        message: 'failure 53',
      },
      {
        at: '1970-01-01T00:00:54.000Z',
        method: 'GET',
        path: '/api/items/54',
        status: 500,
        message: 'failure 54',
      },
    ]);
    expect(log.read(100)).toHaveLength(50);
  });
});
