const DROPPED = /^(domain|secure|samesite|partitioned)\b/i;

/** A Set-Cookie of the site, made to stick on the proxy host and to be sent from inside the preview frame. */
export function proxyCookie(cookie: string): string {
  const parts = cookie
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part !== '' && !DROPPED.test(part));
  return [...parts, 'SameSite=None', 'Secure'].join('; ');
}
