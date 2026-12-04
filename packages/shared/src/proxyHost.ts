const ALPHABET = 'abcdefghijklmnopqrstuvwxyz234567';
const SUFFIX = '.localhost';
const LABEL_MAX = 63;

function toBase32(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let out = '';
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  return bits > 0 ? out + ALPHABET[(value << (5 - bits)) & 31] : out;
}

function fromBase32(text: string): Uint8Array | null {
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const char of text) {
    const index = ALPHABET.indexOf(char);
    if (index < 0) return null;
    value = (value << 5) | index;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Uint8Array.from(out);
}

/**
 * The host name (`<label>.localhost`) that stands for a site on the deck's preview proxy, or null for anything
 * but an http(s) site, or a site whose origin does not fit in one DNS label. Each site gets a host of its own,
 * so the proxied page is its own origin: apart from the deck, and with its own cookies and storage.
 */
export function proxyHost(origin: string): string | null {
  let url: URL;
  try {
    url = new URL(origin);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  const label = toBase32(new TextEncoder().encode(url.origin));
  return label.length > LABEL_MAX ? null : `${label}${SUFFIX}`;
}

/** The origin a Host header stands for (see `proxyHost`), or null when it is not a proxy host. */
export function proxyTarget(hostHeader: string | undefined): string | null {
  const host = (hostHeader ?? '').split(':')[0] ?? '';
  if (!host.endsWith(SUFFIX)) return null;
  const bytes = fromBase32(host.slice(0, -SUFFIX.length));
  if (bytes === null) return null;
  try {
    const url = new URL(new TextDecoder().decode(bytes));
    const http = url.protocol === 'http:' || url.protocol === 'https:';
    return http && proxyHost(url.origin) === host ? url.origin : null;
  } catch {
    return null;
  }
}
