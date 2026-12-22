import { describe, expect, it } from 'vitest';
import { restartKind } from './restartKind.js';

describe('restartKind', () => {
  it('is an update when the installed release changed between the two runs', () => {
    expect(restartKind('0fcf665-1', '297af8d-2', null)).toEqual({
      kind: 'update', cause: 'Deck was updated (release 0fcf665-1 to 297af8d-2): the restart came from the installation, not from a crash.',
    });
  });

  it('is an update when Android says the app process ended because the package was updated', () => {
    expect(restartKind(undefined, null, 'app process exited reason=PACKAGE_UPDATED signal=9 rc=137 rss=1kB')?.kind).toBe('update');
  });

  it('stays a crash when the release is the same, or when the earlier run never recorded one', () => {
    expect(restartKind('a-1', 'a-1', null)).toBeNull();
    expect(restartKind(undefined, 'a-1', null)).toBeNull();
    expect(restartKind('a-1', null, 'app process exited reason=LOW_MEMORY signal=9 rc=137')).toBeNull();
  });
});
