import { describe, expect, it } from 'vitest';
import { signingKey } from './keys.js';
import { Mux } from './mux.js';
import { acceptLink, initiateLink } from './secureLink.js';
import { tunnelRequest } from './tunnelClient.js';
import { memoryWires } from './wire.js';

async function silentPair(): Promise<Mux> {
  const phone = signingKey();
  const pc = signingKey();
  const [a, b] = memoryWires();
  const [left, right] = await Promise.all([
    initiateLink(a, phone, pc.publicKey, null),
    acceptLink(b, pc, () => true, null),
  ]);
  new Mux(right, false, () => undefined); // the far deck takes the request and never answers
  return new Mux(left, true, null);
}

describe('a link that closes while a request waits for its answer', () => {
  it('rejects the request and leaves the process alive', async () => {
    const mux = await silentPair();
    const pending = tunnelRequest(mux, { method: 'GET', path: '/api/chats', headers: {}, body: null });
    const outcome = expect(pending).rejects.toThrow('The link to the other deck closed');
    mux.close();
    await outcome;
    await new Promise((resolve) => setTimeout(resolve, 20)); // let a stray 'error' event surface
  });
});
