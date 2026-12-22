export type ConnectionView = 'connected' | 'connecting' | 'disconnected';

interface Reading {
  enabled: boolean;
  state: string;
  url: string | null;
  stage?: string | undefined;
}

/**
 * The one answer shown on the main screen. A readable link means connected, even while a status
 * check is delayed or the helper is restarting: details belong in the log, never in the headline.
 */
export function connectionView(status: Reading | null, lastLink: string | null): ConnectionView {
  if (!status) return 'connecting';
  if (!status.enabled || status.state === 'disabled') return 'disconnected';
  const link = status.url ?? lastLink;
  if (status.state === 'ready' && link) return 'connected';
  if (link && ['status-check-delayed', 'helper-restarting', 'tailnet-reconnecting', 'https-listener-starting', 'proxy-checking', 'connected'].includes(status.stage ?? '')) return 'connected';
  if (['starting', 'needs-approval', 'https-required'].includes(status.state)) return 'connecting';
  return 'disconnected';
}
