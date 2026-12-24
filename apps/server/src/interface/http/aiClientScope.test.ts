import { describe, expect, it } from 'vitest';
import { aiClientScope } from './aiClientScope.js';

describe('what the Deck token may reach', () => {
  it('allows current and future authenticated API and WebSocket routes', () => {
    for (const [method, url] of [
      ['GET', '/api/chats'], ['GET', '/api/files?path=a'], ['POST', '/api/chats'], ['GET', '/api/chats/c1/events'],
      ['POST', '/api/chats/c1/messages'], ['POST', '/api/chats/c1/stop'], ['PATCH', '/api/chats/c1/config'],
      ['POST', '/api/approvals/a/decision'], ['POST', '/api/external/exec'], ['POST', '/api/external/secret'],
      ['PUT', '/api/resources/performance'], ['GET', '/api/phone/battery'], ['POST', '/api/phone/install-apk'],
      ['DELETE', '/api/chats/c1'], ['GET', '/api/chats/c1/git/review'], ['GET', '/api/profiles'],
      ['POST', '/api/pairing/tags'], ['PUT', '/api/settings'], ['GET', '/api/future-owner-route'], ['GET', '/ws/events'],
    ] as const) expect(aiClientScope(method, url, url.split('?')[0]), `${method} ${url}`).toBe(true);
  });

  it('refuses paths outside the authenticated API and socket surfaces', () => {
    for (const [method, url] of [
      ['GET', '/api/chats/../approvals'], ['GET', '/api/not-registered'], ['GET', '/outside'],
    ] as const) expect(aiClientScope(method, url, url === '/outside' || url === '/api/not-registered' ? undefined : url.split('?')[0]), `${method} ${url}`).toBe(false);
  });
});
