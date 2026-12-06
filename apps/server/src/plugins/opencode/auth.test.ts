import { describe, expect, it } from 'vitest';
import { opencodeAccounts, opencodeAuth } from './auth.js';

const v2 = JSON.stringify([
  { id: 'cred_1', integrationID: 'opencode', label: 'me@example.com', active: true },
]);

describe('reading OpenCode accounts', () => {
  it('reads the integration and label of a saved credential', () => {
    expect(opencodeAccounts(v2)).toEqual([{ provider: 'opencode', name: 'me@example.com' }]);
  });

  it('still reads the older provider/name rows', () => {
    const old = JSON.stringify([{ providerID: 'anthropic', account: 'work' }]);
    expect(opencodeAccounts(old)).toEqual([{ provider: 'anthropic', name: 'work' }]);
  });

  it('is signed out with no credentials and signed in with one', () => {
    expect(opencodeAuth({ code: 0, output: '[]' }).state).toBe('signed-out');
    expect(opencodeAuth({ code: 0, output: v2 }).state).toBe('signed-in');
  });
});
