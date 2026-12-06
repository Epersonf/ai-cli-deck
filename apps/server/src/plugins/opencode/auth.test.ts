import { describe, expect, it } from 'vitest';
import { opencodeAccounts, opencodeAuth } from './auth.js';

/** What `opencode auth list --format json` printed after a real device login (OpenCode 2.4.4). */
const v2 = JSON.stringify([
  {
    id: 'opencode',
    name: 'OpenCode',
    connections: [
      { type: 'credential', id: 'cred_24c3cf72a0010nt48xjd52KNN4', label: 'Personal', method: 'oauth' },
    ],
  },
]);

describe('reading OpenCode accounts', () => {
  it('reads the integration and label of each saved credential', () => {
    expect(opencodeAccounts(v2)).toEqual([{ provider: 'opencode', name: 'Personal' }]);
  });

  it('ignores an integration with no credential saved (an environment key is not an account)', () => {
    const rows = JSON.stringify([
      { id: 'anthropic', name: 'Anthropic', connections: [] },
      { id: 'openai', name: 'OpenAI', connections: [{ type: 'env', label: 'OPENAI_API_KEY' }] },
    ]);
    expect(opencodeAccounts(rows)).toEqual([]);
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
