import { Duplex } from 'node:stream';
import { describe, expect, it } from 'vitest';
import { TailnetSelfCheck } from './TailnetSelfCheck.js';

const replying = (reply: string): Duplex => new Duplex({
  read() {},
  write(_chunk, _encoding, done) { this.push(reply); done(); },
});

describe('TailnetSelfCheck', () => {
  it('is reachable when the deck answers over the tailnet with any HTTP status', async () => {
    const check = new TailnetSelfCheck(async () => replying('HTTP/1.1 403 Forbidden\r\n\r\n'), 500);
    expect(await check.answers('deck.example.ts.net')).toBe(true);
  });

  it('is not reachable when the connection cannot be opened', async () => {
    const check = new TailnetSelfCheck(async () => { throw new Error('no route'); }, 500);
    expect(await check.answers('deck.example.ts.net')).toBe(false);
  });

  it('is not reachable when nothing answers in time', async () => {
    const silent = new Duplex({ read() {}, write(_c, _e, done) { done(); } });
    const check = new TailnetSelfCheck(async () => silent, 50);
    expect(await check.answers('deck.example.ts.net')).toBe(false);
  });

  it('is not reachable when the answer is not HTTP', async () => {
    const check = new TailnetSelfCheck(async () => replying('garbage'), 500);
    expect(await check.answers('deck.example.ts.net')).toBe(false);
  });
});
