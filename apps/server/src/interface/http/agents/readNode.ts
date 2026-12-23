import { timingSafeEqual } from 'node:crypto';
import type { IncomingHttpHeaders } from 'node:http';
import { isAgentTag } from '../../../domain/agents/isAgentTag.js';
import type { TailnetIdentity } from '../../../domain/agents/TailnetIdentity.js';
import { isLoopbackAddress } from '../guards.js';

const MAX_TAGS = 16;
const NODE_ID = /^[A-Za-z0-9._-]{1,64}$/;
const sameSecret = (given: string, wanted: string): boolean =>
  given.length === wanted.length && timingSafeEqual(Buffer.from(given), Buffer.from(wanted));
const one = (value: string | string[] | undefined): string => (typeof value === 'string' ? value : '');

/**
 * The tailnet node behind a request. The helper (tsnet) runs Tailscale's own whois on the real connection and
 * signs the answer with the secret it shares with this server. Nothing the client sends counts: not its name,
 * not an id, not its tags, not X-Forwarded-For. A request that did not come from the helper over loopback, that carries the
 * Funnel header, or that lacks the secret has no identity.
 */
export function readNode(headers: IncomingHttpHeaders, remoteAddress: string, secret: string): TailnetIdentity | null {
  if (secret === '' || !isLoopbackAddress(remoteAddress)) return null;
  if (headers['tailscale-funnel-request'] !== undefined) return null;
  if (!sameSecret(one(headers['x-deck-tailnet-secret']), secret)) return null;
  const id = one(headers['x-deck-node-id']);
  if (!NODE_ID.test(id)) return null;
  const tags = one(headers['x-deck-node-tags']).split(',').filter(isAgentTag).slice(0, MAX_TAGS);
  return { id, name: one(headers['x-deck-node-name']).slice(0, 100), ip: one(headers['x-deck-node-ip']).slice(0, 64), tags };
}
