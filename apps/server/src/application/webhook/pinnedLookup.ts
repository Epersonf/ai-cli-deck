import { isIP, type LookupFunction } from 'node:net';

/** A DNS lookup that ignores the name and answers with the addresses that were already checked. */
export function pinnedLookup(addresses: readonly string[]): LookupFunction {
  const entries = addresses.map((address) => ({ address, family: isIP(address) }));
  return (_host, options, callback) => {
    const first = entries[0];
    if (!first) return callback(new Error('No address to connect to'), '', 0);
    if (options.all) return (callback as unknown as (e: null, a: typeof entries) => void)(null, entries);
    return callback(null, first.address, first.family);
  };
}
