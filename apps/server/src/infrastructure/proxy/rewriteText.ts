/**
 * Text of a proxied page (HTML, CSS, scripts, JSON) with the site's own absolute addresses pointed at the proxy
 * host, so links and requests the page builds from them keep going through the proxy.
 */
export function rewriteText(text: string, origin: string, proxyHost: string): string {
  const bare = origin.slice(origin.indexOf('//'));
  const slashed = (value: string): string => value.replaceAll('/', '\\/');
  return text
    .replaceAll(origin, `http://${proxyHost}`)
    .replaceAll(slashed(origin), slashed(`http://${proxyHost}`))
    .replaceAll(bare, `//${proxyHost}`);
}
