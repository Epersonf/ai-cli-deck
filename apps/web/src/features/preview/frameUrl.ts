const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?([/?#]|$)/i;
const SCHEME = /^[a-z][a-z0-9+.-]*:\/\//i;

/**
 * The web address a typed text means (http for a local address, https for the rest when no scheme is typed),
 * or null when it is not one.
 */
export function frameUrl(input: string): string | null {
  const text = input.trim();
  if (text === '' || /\s/.test(text)) return null;
  const full = SCHEME.test(text) ? text : `${LOCAL.test(text) ? 'http' : 'https'}://${text}`;
  try {
    const url = new URL(full);
    const web = url.protocol === 'http:' || url.protocol === 'https:';
    return web && url.username === '' && url.password === '' ? url.toString() : null;
  } catch {
    return null;
  }
}
