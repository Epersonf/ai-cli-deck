import type { AgentScope } from './AgentScope.js';
import { FULL_ROUTE_RULES } from './fullRouteRules.js';

const ID = '[A-Za-z0-9._-]+';
const RULES: ReadonlyArray<readonly [AgentScope, RegExp]> = [
  ['read', new RegExp(`^GET /api/(?:providers|chats|chats/titles|sessions)$`)],
  ['read', new RegExp(`^GET /api/(?:chats|sessions)/${ID}(?:/events|/git|/git/diff)?$`)],
  ['files', /^GET \/api\/files$/],
  ['files', new RegExp(`^GET /api/(?:chats|sessions)/${ID}/(?:tree|file)$`)],
  ['send', new RegExp(`^POST /api/chats/${ID}/(?:messages|stop)$`)],
  ['send', new RegExp(`^POST /api/sessions/${ID}/interrupt$`)],
  ['create', /^POST \/api\/chats$/],
];

/**
 * The scope a route needs, or null when no scope covers it: nobody reaches a route that is not listed. This is the
 * one source of what the Deck token and a paired agent may reach: the token reaches every listed route, an agent
 * the ones its scopes cover (full access covers all).
 */
export function scopeOfRoute(method: string, url: string): AgentScope | null {
  const key = `${method} ${url.split('?')[0] ?? url}`;
  const plain = RULES.find(([, rule]) => rule.test(key))?.[0];
  if (plain) return plain;
  return FULL_ROUTE_RULES.some((rule) => rule.test(key)) ? 'full' : null;
}
