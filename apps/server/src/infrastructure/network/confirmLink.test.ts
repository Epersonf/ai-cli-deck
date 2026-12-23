import { describe, expect, it } from 'vitest';
import { confirmLink } from './confirmLink.js';
import type { TailnetLinkStatus } from './TailnetLinkStatus.js';

const starting: TailnetLinkStatus = { state: 'starting', url: 'https://d.ts.net', loginUrl: null, stage: 'node-authenticating' };

describe('confirmLink', () => {
  it('reports ready when the helper still says starting but the deck answers over the tailnet', async () => {
    const result = await confirmLink(starting, 'd.ts.net', async () => true);
    expect(result).toMatchObject({ state: 'ready', stage: 'connected', cause: null, url: 'https://d.ts.net' });
  });

  it('keeps the helper state when the deck does not answer', async () => {
    expect(await confirmLink(starting, 'd.ts.net', async () => false)).toBe(starting);
  });

  it('does not probe when the link is ready, disabled or has no host', async () => {
    let probes = 0;
    const probe = async (): Promise<boolean> => { probes += 1; return true; };
    const ready: TailnetLinkStatus = { ...starting, state: 'ready' };
    const disabled: TailnetLinkStatus = { ...starting, state: 'disabled' };
    await confirmLink(ready, 'd.ts.net', probe);
    await confirmLink(disabled, 'd.ts.net', probe);
    await confirmLink(starting, null, probe);
    expect(probes).toBe(0);
  });

  it('keeps a login request pending', async () => {
    const login: TailnetLinkStatus = { ...starting, state: 'needs-approval', loginUrl: 'https://login' };
    expect(await confirmLink(login, 'd.ts.net', async () => true)).toBe(login);
  });
});
