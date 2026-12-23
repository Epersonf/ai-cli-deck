import type { TailnetLinkStatus } from './TailnetLinkStatus.js';

const UNSETTLED = new Set<TailnetLinkStatus['state']>(['starting', 'unavailable', 'not-connected', 'serve-inactive', 'error']);

/** The helper's own label can lag behind reality: if the deck answers on its tailnet address, the link is ready. */
export async function confirmLink(
  status: TailnetLinkStatus,
  host: string | null,
  answers: (host: string) => Promise<boolean>,
): Promise<TailnetLinkStatus> {
  if (!host || !UNSETTLED.has(status.state) || status.loginUrl) return status;
  if (!await answers(host)) return status;
  return { ...status, state: 'ready', url: `https://${host}`, stage: 'connected', cause: null };
}
