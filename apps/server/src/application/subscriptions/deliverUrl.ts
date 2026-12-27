import type { Post } from '../webhook/postPinned.js';
import { vetTarget, type Resolve } from '../webhook/vetTarget.js';

interface Request {
  url: string;
  headers: Record<string, string>;
  allowLocal: boolean;
  body: string;
}

const TIMEOUT_MS = 10_000;

/** POSTs an event to a subscriber, trying twice. Answers the failure, never holding the address or a header. */
export async function deliverUrl({ url, headers, allowLocal, body }: Request, post: Post, resolve: Resolve): Promise<string | null> {
  const target = await vetTarget(url, allowLocal, resolve).catch(() => null);
  if (!target) return 'Blocked address';
  const attempt = (): Promise<string | null> =>
    post({ ...target, headers: { ...headers, 'content-type': 'application/json' }, body, timeoutMs: TIMEOUT_MS })
      .then((status) => (status >= 200 && status < 300 ? null : `The server answered ${status}`))
      .catch(() => 'The request failed');
  return (await attempt()) === null ? null : attempt();
}
