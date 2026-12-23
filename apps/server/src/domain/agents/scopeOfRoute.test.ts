import { describe, expect, it } from 'vitest';
import { isSecretPath } from './isSecretPath.js';
import { scopeOfRoute } from './scopeOfRoute.js';

describe('agent route scopes', () => {
  it('maps the listed routes to their scope', () => {
    expect(scopeOfRoute('GET', '/api/chats/titles')).toBe('read');
    expect(scopeOfRoute('GET', '/api/chats/c1/git/diff?path=a.ts')).toBe('read');
    expect(scopeOfRoute('GET', '/api/files?sessionId=c1&path=a.ts')).toBe('files');
    expect(scopeOfRoute('GET', '/api/chats/c1/tree')).toBe('files');
    expect(scopeOfRoute('POST', '/api/chats/c1/messages')).toBe('send');
    expect(scopeOfRoute('POST', '/api/chats/c1/stop')).toBe('send');
    expect(scopeOfRoute('POST', '/api/chats')).toBe('create');
  });

  it('denies every route that is not listed', () => {
    for (const [method, url] of [
      ['POST', '/api/approvals/a1/decision'], ['GET', '/api/approvals'], ['PUT', '/api/resources/performance'],
      ['PUT', '/api/chats/c1/resources'], ['GET', '/api/pairing/agents'], ['POST', '/api/pairing/agents/r1/approve'],
      ['DELETE', '/api/chats/c1'], ['POST', '/api/external/exec'], ['POST', '/api/phone/torch'],
      ['POST', '/api/chats/c1/permissions/p1/decision'], ['GET', '/api/chats/../approvals'],
    ] as const) expect(scopeOfRoute(method, url), `${method} ${url}`).toBeNull();
  });
});

describe('secret paths', () => {
  it('blocks env files, keys and the token file, and allows ordinary files', () => {
    for (const path of ['.env', 'app/.env.local', 'keys/server.pem', '~/.ssh/id_rsa', 'cfg/auth.json', 'x/access-token.txt', 'a/b.key'])
      expect(isSecretPath(path), path).toBe(true);
    for (const path of ['src/index.ts', 'README.md', 'docs/environment.md']) expect(isSecretPath(path), path).toBe(false);
  });
});
