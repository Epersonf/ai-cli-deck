import { describe, expect, it } from 'vitest';
import { signingKey } from './keys.js';
import { MAX_FRAME } from './maxFrame.js';
import { Mux } from './mux.js';
import { bridge, type PeerSocket } from './peerSocket.js';
import { acceptLink, initiateLink } from './secureLink.js';
import { memoryWires } from './wire.js';

describe('a socket message too big for one frame', () => {
  it('closes that socket and keeps the link', async () => {
    const phone = signingKey();
    const pc = signingKey();
    const [a, b] = memoryWires();
    const [left] = await Promise.all([
      initiateLink(a, phone, pc.publicKey, null),
      acceptLink(b, pc, () => true, null),
    ]);
    const mux = new Mux(left, true, null);
    let say: (data: Buffer, binary: boolean) => void = () => undefined;
    let closedWith = 0;
    const socket: PeerSocket = {
      send: () => undefined,
      close: (code) => (closedWith = code ?? 0),
      onMessage: (listener) => (say = listener),
      onClose: () => undefined,
    };
    bridge(mux, mux.open({ frame: () => undefined, drop: () => undefined }), socket);
    say(Buffer.alloc(MAX_FRAME), false);
    expect(closedWith).toBe(4413);
    expect(mux.closed).toBe(false);
    mux.close();
  });
});
