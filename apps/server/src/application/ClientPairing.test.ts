import { describe, expect, it } from 'vitest';
import { ClientPairing } from './ClientPairing.js';
import { PairingRequests } from './PairingRequests.js';

function setup(token: string | null = 'secret-token') {
  let n = 0;
  const requests = new PairingRequests(() => 0, () => '123456', () => `r${n++}`);
  return { requests, pairing: new ClientPairing(requests, () => token) };
}

describe('AI client pairing without a token', () => {
  it('shows a code on the deck and hands the token over for that code', () => {
    const { requests, pairing } = setup();
    const { id } = pairing.start('Claude Duet');
    expect(requests.list()).toEqual([expect.objectContaining({ id, name: 'Claude Duet', code: '123456' })]);
    expect(pairing.confirm(id, '123456')).toBe('secret-token');
    expect(requests.list()).toEqual([]);
  });

  it('refuses a wrong code, ends the request and slows the next one', () => {
    const { requests, pairing } = setup();
    const { id } = pairing.start('Claude Duet');
    expect(() => pairing.confirm(id, '000000')).toThrow('Wrong code');
    expect(requests.list()).toEqual([]);
    expect(() => pairing.start('Claude Duet')).toThrow('paused');
  });

  it('cannot confirm twice or an unknown request', () => {
    const { pairing } = setup();
    const { id } = pairing.start('x');
    pairing.confirm(id, '123456');
    expect(() => pairing.confirm(id, '123456')).toThrow('not found');
    expect(() => pairing.confirm('nope', '123456')).toThrow('not found');
  });

  it('forgets a request the user refused on the deck', () => {
    const { requests, pairing } = setup();
    const { id } = pairing.start('x');
    requests.refuse(id);
    expect(() => pairing.confirm(id, '123456')).toThrow('not found');
  });

  it('is unavailable while the deck has no access token', () => {
    const { pairing } = setup(null);
    expect(() => pairing.start('x')).toThrow('token');
  });
});
