import { resolveHost, vetTarget, type Resolve } from './vetTarget.js';

/** Throws unless the webhook address is safe to call (see `vetTarget`). */
export async function checkTarget(
  url: string,
  allowLocal: boolean,
  resolve: Resolve = resolveHost,
): Promise<URL> {
  return (await vetTarget(url, allowLocal, resolve)).url;
}
