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
];

/** The scope a route needs, or null when no scope covers it: agents never reach a route that is not listed. */
export function scopeOfRoute(method: string, url: string): AgentScope | null {
  const key = `${method} ${url.split('?')[0] ?? url}`;
  return RULES.find(([, rule]) => rule.test(key))?.[0] ?? null;
}
