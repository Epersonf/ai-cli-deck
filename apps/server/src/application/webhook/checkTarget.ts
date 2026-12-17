import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import { invalid } from '../../domain/errors.js';
import { isInternalAddress } from './isInternalAddress.js';

/** Every address a host name points to. */
export type Resolve = (host: string) => Promise<string[]>;

export const resolveHost: Resolve = async (host) =>
  (await lookup(host, { all: true })).map((entry) => entry.address);

/**
 * Throws unless the webhook address is safe to call: http or https only, and (unless the person
 * allowed local destinations) no host that is, or resolves to, an internal address.
 */
export async function checkTarget(
  url: string,
  allowLocal: boolean,
  resolve: Resolve = resolveHost,
): Promise<URL> {
  let target: URL;
  try {
    target = new URL(url);
  } catch {
    throw invalid('The webhook address is not a valid URL');
  }
  if (target.protocol !== 'http:' && target.protocol !== 'https:')
    throw invalid('The webhook address must start with http:// or https://');
  if (target.username !== '' || target.password !== '')
    throw invalid('Put no user or password in the webhook address: use the secret');
  if (allowLocal) return target;
  const host = target.hostname.replace(/^\[|\]$/g, '');
  const addresses = isIP(host) ? [host] : await resolve(host).catch(() => []);
  if (addresses.length === 0) throw invalid('The webhook host could not be resolved');
  if (addresses.some(isInternalAddress))
    throw invalid(
      'The webhook points to this machine or an internal network: allow local destinations to use it',
    );
  return target;
}
