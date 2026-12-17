import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import { invalid } from '../../domain/errors.js';
import { isInternalAddress } from './isInternalAddress.js';

/** Every address a host name points to. */
export type Resolve = (host: string) => Promise<string[]>;

export const resolveHost: Resolve = async (host) =>
  (await lookup(host, { all: true })).map((entry) => entry.address);

/** A checked webhook address and the IPs it was checked against (empty when local ones are allowed). */
export interface VettedTarget {
  url: URL;
  addresses: string[];
}

/**
 * Throws unless the webhook address is safe to call: http or https only, and (unless the person
 * allowed local destinations) no host that is, or resolves to, an internal address. The addresses it
 * returns are the ones to connect to, so the name is never resolved a second time.
 */
export async function vetTarget(
  url: string,
  allowLocal: boolean,
  resolve: Resolve = resolveHost,
): Promise<VettedTarget> {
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
  if (allowLocal) return { url: target, addresses: [] };
  const host = target.hostname.replace(/^\[|\]$/g, '');
  const addresses = isIP(host) ? [host] : await resolve(host).catch(() => []);
  if (addresses.length === 0) throw invalid('The webhook host could not be resolved');
  if (addresses.some(isInternalAddress))
    throw invalid(
      'The webhook points to this machine or an internal network: allow local destinations to use it',
    );
  return { url: target, addresses };
}
