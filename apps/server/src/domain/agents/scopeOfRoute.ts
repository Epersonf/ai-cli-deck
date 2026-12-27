import type { AgentScope } from './AgentScope.js';

const ID = '[A-Za-z0-9._-]+';
const RULES: ReadonlyArray<readonly [AgentScope, RegExp]> = [
  ['read', new RegExp(`^GET /api/(?:providers|chats|chats/titles|sessions)$`)],
  ['read', new RegExp(`^GET /api/(?:chats|sessions)/${ID}(?:/events|/git|/git/diff)?$`)],
  ['files', /^GET \/api\/files$/],
  ['files', new RegExp(`^GET /api/(?:chats|sessions)/${ID}/(?:tree|file)$`)],
  ['send', new RegExp(`^POST /api/chats/${ID}/(?:messages|stop)$`)],
  ['send', new RegExp(`^POST /api/sessions/${ID}/interrupt$`)],
  ['create', /^POST \/api\/chats$/],
  // Listening to events tells no more than reading the chats; a script or an internal address needs full access.
  ['read', /^(?:GET|POST) \/api\/subscriptions$/],
  ['read', new RegExp(`^DELETE /api/subscriptions/${ID}$`)],
];

/**
 * The scope a route needs, or null when no scope covers it: nobody reaches a route that is not listed. This is the
 * Narrow scopes stay explicit. Full access is resolved by the caller as all routes that caller may authenticate to.
 */
export function scopeOfRoute(method: string, url: string): AgentScope | null {
  const key = `${method} ${url.split('?')[0] ?? url}`;
  const plain = RULES.find(([, rule]) => rule.test(key))?.[0];
  if (plain) return plain;
  return null;
}
