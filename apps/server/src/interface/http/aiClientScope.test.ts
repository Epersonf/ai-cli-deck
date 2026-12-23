import { describe, expect, it } from 'vitest';
import { aiClientScope } from './aiClientScope.js';

describe('what the Deck token may reach', () => {
  it('allows the documented routes, the same ones a paired agent with full access reaches', () => {
    for (const [method, url] of [
      ['GET', '/api/chats'], ['GET', '/api/files?path=a'], ['POST', '/api/chats'], ['GET', '/api/chats/c1/events'],
      ['POST', '/api/chats/c1/messages'], ['POST', '/api/chats/c1/stop'], ['PATCH', '/api/chats/c1/config'],
      ['POST', '/api/approvals/a/decision'], ['POST', '/api/external/exec'], ['POST', '/api/external/secret'],
      ['PUT', '/api/resources/performance'], ['GET', '/api/phone/battery'], ['POST', '/api/phone/install-apk'],
      ['DELETE', '/api/chats/c1'], ['GET', '/api/chats/c1/git/review'],
    ] as const) expect(aiClientScope(method, url), `${method} ${url}`).toBe(true);
  });

  it('refuses everything else, owner routes included', () => {
    for (const [method, url] of [
      ['GET', '/api/pairing/agents'], ['POST', '/api/pairing/tags'], ['PUT', '/api/settings'], ['GET', '/api/chats/../approvals'],
      ['POST', '/api/phone/camera'], ['DELETE', '/api/pairing/agents/n1'],
    ] as const) expect(aiClientScope(method, url), `${method} ${url}`).toBe(false);
  });
});
