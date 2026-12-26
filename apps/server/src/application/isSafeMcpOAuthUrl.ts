export function isSafeMcpOAuthUrl(value: string | URL): boolean {
  const url = typeof value === 'string' ? new URL(value) : value;
  return url.protocol === 'https:' || (
    url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  );
}
