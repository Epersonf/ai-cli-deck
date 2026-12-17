import { isIP } from 'node:net';

const inV4 = (parts: number[], first: number, second?: [number, number]): boolean =>
  parts[0] === first &&
  (second === undefined || ((parts[1] ?? 0) >= second[0] && (parts[1] ?? 0) <= second[1]));

function internalV4(address: string): boolean {
  const p = address.split('.').map(Number);
  return (
    inV4(p, 0) || // "this network"
    inV4(p, 10) ||
    inV4(p, 127) || // loopback
    inV4(p, 169, [254, 254]) || // link-local, including the cloud metadata address 169.254.169.254
    inV4(p, 172, [16, 31]) ||
    inV4(p, 192, [168, 168]) ||
    inV4(p, 100, [64, 127]) || // carrier-grade NAT (also Alibaba's metadata 100.100.100.200)
    inV4(p, 192, [0, 0]) ||
    (p[0] ?? 0) >= 224 // multicast and reserved
  );
}

/** Addresses of this machine, its network or a cloud's metadata service: never reached unless the person allows it. */
export function isInternalAddress(address: string): boolean {
  const kind = isIP(address);
  if (kind === 4) return internalV4(address);
  if (kind !== 6) return true; // not an address at all: treat as unsafe
  const text = address.toLowerCase();
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(text);
  if (mapped?.[1]) return internalV4(mapped[1]);
  const hex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(text);
  if (hex?.[1] && hex[2]) {
    const high = parseInt(hex[1], 16);
    const low = parseInt(hex[2], 16);
    return internalV4(`${high >> 8}.${high & 255}.${low >> 8}.${low & 255}`);
  }
  return (
    text === '::' ||
    text === '::1' ||
    /^f[cd]/.test(text) || // unique local fc00::/7
    /^fe[89ab]/.test(text) || // link-local fe80::/10
    text.startsWith('ff') || // multicast
    text.startsWith('64:ff9b:') // NAT64 can reach IPv4 internals
  );
}
