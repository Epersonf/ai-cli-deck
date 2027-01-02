import { describe, expect, it } from 'vitest';
import { signingKey } from './keys.js';
import { Mux } from './mux.js';
import { acceptLink, initiateLink } from './secureLink.js';
import { tunnelRequest } from './tunnelClient.js';
import { memoryWires, type Wire } from './wire.js';

async function silentPair(): Promise<{ mux: Mux; wire: Wire }> {
  const phone = signingKey();
  const pc = signingKey();
  const [a, b] = memoryWires();
  const [left, right] = await Promise.all([
    initiateLink(a, phone, pc.publicKey, null),
    acceptLink(b, pc, () => true, null),
  ]);
  new Mux(right, false, () => undefined); // the far deck takes the request and never answers
  return { mux: new Mux(left, true, null), wire: b };
}

const waiting = (mux: Mux): Promise<unknown> =>
  tunnelRequest(mux, { method: 'GET', path: '/api/chats', headers: {}, body: null });

describe('why a link closed shows in the error of the requests it cut off', () => {
  it('names the close code when the connection closes', async () => {
    const { mux, wire } = await silentPair();
    const pending = expect(waiting(mux)).rejects.toThrow('the connection closed (code 1009)');
    wire.close(1009);
    await pending;
  });

  it('names the reason given when this deck closes the link', async () => {
    const { mux } = await silentPair();
    const pending = expect(waiting(mux)).rejects.toThrow('no reply for 45 s');
    mux.close('no reply for 45 s');
    await pending;
  });

  it('says it was closed here when no reason is given', async () => {
    const { mux } = await silentPair();
    const pending = expect(waiting(mux)).rejects.toThrow('this deck ended it');
    mux.close();
    await pending;
  });
});
