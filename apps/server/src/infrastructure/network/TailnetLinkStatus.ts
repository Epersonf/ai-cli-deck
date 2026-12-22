export type TailnetLinkStatus = {
  state: 'unavailable' | 'disabled' | 'starting' | 'needs-approval' | 'not-connected' | 'serve-inactive' | 'https-required' | 'ready' | 'error';
  url: string | null;
  loginUrl: string | null;
  cause?: string | null;
  stage?: string;
  elapsedMs?: number;
};
