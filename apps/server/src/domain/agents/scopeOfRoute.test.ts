import { describe, expect, it } from 'vitest';
import { isSecretPath } from './isSecretPath.js';
import { covers } from './covers.js';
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

  it('leaves owner and new routes outside the narrow scopes', () => {
    for (const [method, url] of [
      ['GET', '/api/pairing/agents'], ['POST', '/api/pairing/agents/r1/approve'], ['PUT', '/api/pairing/requests/r1/scopes'],
      ['POST', '/api/pairing/tags'], ['DELETE', '/api/pairing/tags/tag%3Aai'], ['GET', '/api/chats/../approvals'],
      ['PUT', '/api/settings'], ['POST', '/api/login'], ['DELETE', '/api/pairing/agents/n1'], ['GET', '/api/agent-mcp'],
      ['GET', '/api/routines'], ['DELETE', '/api/routines/r1'], ['PUT', '/api/routines/time-zone'], ['POST', '/api/routines/r1/run'],
    ] as const) expect(scopeOfRoute(method, url), `${method} ${url}`).toBeNull();
  });
});

describe('full access routes', () => {
  it('keeps narrow scopes explicit while full access is resolved by authentication', () => {
    for (const [method, url] of [
      ['POST', '/api/approvals/a1/decision'], ['GET', '/api/approvals'], ['PUT', '/api/resources/performance'],
      ['PUT', '/api/chats/c1/resources'], ['DELETE', '/api/chats/c1'], ['POST', '/api/external/exec'],
      ['POST', '/api/external/secret'], ['POST', '/api/external/browser'], ['POST', '/api/phone/torch'],
      ['GET', '/api/phone/battery'], ['POST', '/api/chats/c1/permissions/p1/decision'], ['PATCH', '/api/chats/c1/config'],
      ['PATCH', '/api/chats/c1/archive'], ['GET', '/api/chats/c1/git/review'], ['GET', '/api/providers/claude/models'],
    ] as const) expect(scopeOfRoute(method, url), `${method} ${url}`).toBeNull();
  });
});

describe('what a scope list covers', () => {
  it('lets full access use every scope, and a plain scope only itself', () => {
    expect(covers(['full'], 'files')).toBe(true);
    expect(covers(['full'], 'full')).toBe(true);
    expect(covers(['read', 'send'], 'send')).toBe(true);
    expect(covers(['read', 'send'], 'full')).toBe(false);
    expect(covers([], 'read')).toBe(false);
  });
});

describe('secret paths', () => {
  it('blocks env files, keys and the token file, and allows ordinary files', () => {
    for (const path of ['.env', 'app/.env.local', 'keys/server.pem', '~/.ssh/id_rsa', 'cfg/auth.json', 'x/access-token.txt', 'a/b.key'])
      expect(isSecretPath(path), path).toBe(true);
    for (const path of ['src/index.ts', 'README.md', 'docs/environment.md']) expect(isSecretPath(path), path).toBe(false);
  });
});
